# 🚂 RailwayData — Reverse Engineering & Web Scraping the Indian Railways Database

> A deep-dive data engineering project that extracts, decodes, and enriches the **complete Indian Railways dataset** by reverse engineering the **"Where is My Train"** Android app and scraping **erail.in** — producing **120,000+ documents** across **35 MongoDB collections**.

---

## 🎯 Project Overview

Indian Railways operates **12,000+ trains** across **9,000+ stations** daily, making it one of the largest railway networks in the world. This project builds a comprehensive, queryable database of the entire network by combining three data sources:

1. **Reverse Engineering** — Extracting and decoding binary data files from the "Where is My Train" Android APK
2. **Web Scraping** — Automating data collection from erail.in (running days, detailed routes)
3. **Open Data Integration** — Enriching with GPS coordinates, city names, and zone mappings from datameet/railways

The result is a rich MongoDB database that powers an interactive showcase website.

---

## 🔓 Reverse Engineering — The "Where is My Train" APK

### What is "Where is My Train"?

"Where is My Train" (by Sigmoid Labs, later acquired by Google) is one of India's most popular train tracking apps. What makes it special is that it works **offline** — the entire train schedule database is embedded inside the APK as compressed binary files. This is what we reverse engineered.

### Step 1: APK Extraction

The APK was pulled directly from a rooted Android device using ADB (Android Debug Bridge):

```bash
# Enable USB Debugging on the phone first
adb shell pm list packages | findstr train
# → package:com.whereismytrain.android

adb shell pm path com.whereismytrain.android
adb pull /data/app/.../base.apk    # ~30 MB APK file
```

An APK is just a ZIP archive. We extracted it with 7-Zip to access the `assets/` directory, which contained:

```
base/assets/
├── databases/
│   ├── whereismytrain.db    ← Station codes + GID mapping (SQLite)
│   ├── schedule.db          ← Metro/local train schedules
│   └── userData.db          ← User profile schema
├── train_info/
│   ├── coach_positions.txt  ← Coach layout data
│   ├── classes_gid.txt      ← Ticket class GID mapping
│   └── kodu                 ← Station zone mapping
├── t/
│   ├── ladoo                ← 4.6 MB binary — full train route DB ⭐
│   ├── boondi               ← Station search index
│   └── munthiri             ← Route search index
├── mankatha_*               ← Fare & pricing data
├── explore/                 ← Station details (protobuf format)
└── data_version.txt         ← Version: v7.2.9
```

### Step 2: Java Decompilation with JADX

We used **JADX** (a Java/Android decompiler) to convert the compiled `.dex` bytecode back to readable Java source code. The APK contained:

- **14,320 classes** and **81,781 methods**
- Obfuscated class names (e.g., `defpackage.lxh`, `defpackage.mxc`)
- String literals reversed to hide file references:
  - `"oodal".reverse()` → `"ladoo"` (train routes)
  - `"idnoob".reverse()` → `"boondi"` (station index)
  - `"irihtnum".reverse()` → `"munthiri"` (search index)

The key discovery was **Method G()** in class `defpackage.lxh` — a 723-instruction method that initially failed to decompile. By enabling JADX's debug mode and "Show inconsistent code" option, we recovered the complete binary parser logic, revealing exactly how the app reads the `ladoo` file.

### Step 3: Binary Format Reverse Engineering

The `ladoo` file (4.6 MB) is a sequential list of train records with **no file header and no gaps** — just train after train:

```
[Train 16317][Train 16318][Train 16788]... × 10,456 trains
```

#### Record Structure (per train)

**Header (variable length):**

| Field | Type | Size | Description |
|---|---|---|---|
| `train_number` | int32 (Big Endian) | 4 bytes | e.g., 16317 |
| `start_date` | int16 (packed) | 2 bytes | Year(7 bits) + Month(4) + Day(5) |
| `end_date` | int16 (packed) | 2 bytes | Same packing format |
| `class_flags` | uint8 (bitmask) | 1 byte | Available coach classes |
| `packed_info` | uint32 | 4 bytes | Departure time + reference |
| `connection_count` | uint8 | 1 byte | Usually 0 |
| `station_count` | int16 | 2 bytes | Number of stops |

**Station Records (14 bytes × station_count):**

| Field | Type | Size | Description |
|---|---|---|---|
| `station_gid` | int16 | 2 bytes | Maps to station code via SQLite |
| `time_packed` | uint16 | 2 bytes | Delta minutes + flag (bit 0) |
| `distance_packed` | uint16 | 2 bytes | Distance in km × 100 |
| `halt_packed` | uint16 | 2 bytes | Halt duration + flag (bit 0) |
| `s4` | int16 | 2 bytes | Arrival time adjustment |
| `s5` | int16 | 2 bytes | Departure time adjustment |
| `coach_byte` | uint8 | 1 byte | Platform information |
| `platform_char` | uint8 | 1 byte | '!' means no platform |

#### Key Encoding Techniques Discovered

- **Big Endian Byte Ordering:** Java's `DataInputStream` reads most-significant-byte-first. We used Python's `struct.unpack('>i', data)` to match.
- **GID Mapping:** Stations stored as 2-byte integer IDs instead of string codes (GID 90 = "CAPE", GID 1 = "NDLS"). Over 10,000+ trains × 50+ stations, this saves megabytes — critical for an offline mobile app.
- **Date Packing:** A single 16-bit integer holds year (bits 0–6), month (bits 7–10), and day (bits 11–15). Example: 28953 → 2025-02-14.
- **Bit Packing:** Time deltas and halt flags share a single uint16 — bit 0 is the flag, bits 1–15 are the value.

### Step 4: Python Decoder

The [`decode_ladoo.py`](Railway_data/reverse_engineering/decode_ladoo.py) script implements the complete binary parser:

- Reads the 4.6 MB `ladoo` file using Python's `struct` module
- Maps station GIDs to codes using the `whereismytrain.db` SQLite database
- Outputs structured JSON with station codes, arrival/departure times, distances, and day numbers
- **Result:** 10,456 complete train routes decoded in ~5 seconds

---

## 🌐 Web Scraping — erail.in

The APK data doesn't include running days (which days of the week a train operates) for long-distance trains. We built two scrapers to fetch this from **erail.in**:

### Scraper 1: Running Days (HTTP API)

[`scrape_running_days.py`](Railway_data/scraping/scrape_running_days.py) discovered that erail.in has a undocumented API endpoint:

```
GET erail.in/rail/getTrains.aspx?TrainNo=17225&DataType=0&Language=0&Cache=true
```

This returns a **tilde-delimited (`~`)** text response with 15+ fields per train — train name, type, source, destination, departure, arrival, duration, distance, running days, etc.

- **Concurrency:** 5 threads with `ThreadPoolExecutor`, 0.1s delay each
- **Result:** 12,341 trains enriched with running days and metadata
- **Time:** ~20 minutes for all trains

### Scraper 2: Detailed Routes (Selenium)

[`scrape_train_routes.py`](Railway_data/scraping/scrape_train_routes.py) collects the full stopping pattern (every station, arrival/departure time, halt duration, distance) for each train.

The route tables on erail.in are **rendered by JavaScript** — they don't exist in the initial HTML. This means simple HTTP requests (`requests.get()`) can't access them. We used **Selenium with headless Chrome** to:

1. Navigate to erail.in
2. Locate the train number input field (not the PNR input!)
3. Enter the train number and click "Find Train"
4. Wait for the JavaScript-rendered route table to appear in the DOM
5. Execute JavaScript to extract all table rows (station name, zone, arrival, departure, halt, distance, day)
6. Save to MongoDB `train_routes` collection

**Technical details:**
- **5 parallel headless Chrome instances** (configurable via `MAX_WORKERS`)
- **Error recovery:** Auto-dismisses JS alert dialogs, recreates the WebDriver after 5 consecutive failures
- **Resumable:** Progress saved to JSON after each train, safe to Ctrl+C and restart
- **Result:** 8,000+ train routes with full stop details

### Gap Filling: datameet Open Dataset

[`fill_from_datameet.py`](Railway_data/filling_gaps/fill_from_datameet.py) uses the open-source [datameet/railways](https://github.com/datameet/railways) dataset from GitHub to:

- Add **city names** to station records
- Fill missing **GPS coordinates** (latitude/longitude)
- Map stations to **railway zones and divisions**
- Reach near-100% data completeness

---

## 📊 Database Overview

The `RailwayData` MongoDB database contains **35 collections** organized into 5 categories:

### Train Data (8 collections)
| Collection | Documents | Description |
|---|---|---|
| `train_info` | 12,341 | Master train data (number, name, type, stations, times, running days) |
| `train_routes` | 8,000+ | Detailed route with every stop (scraped from erail.in) |
| `train_route_decoded` | 10,456 | Routes decoded from APK binary files |
| `coach_positions` | 6,500+ | Coach layouts and rake types |
| `train_aka_info` | 1,000+ | Alternate train names for search |
| `train_info_local` | — | Local language train names |
| `train_aka_info_local` | — | Local language alternate names |
| `train_history` | — | User train search history (runtime) |

### Station Data (6 collections)
| Collection | Documents | Description |
|---|---|---|
| `station_info` | 9,956 | Station master data (code, name, GPS, city, popularity) |
| `station_zones` | 7,500+ | Zone and division mapping for stations |
| `station_aka_info` | 3,000+ | Alternate station names |
| `platform_direction` | 2,000+ | Platform assignments per direction |
| `station_info_local` | — | Local language station names |
| `station_aka_info_local` | — | Local language alternate names |

### Schedule — Metro/Local (7 collections)
| Collection | Documents | Description |
|---|---|---|
| `schedule_trips` | 15,000+ | Individual metro/local train trips |
| `schedule_stop_times` | 30,000+ | Stop times for each trip |
| `schedule_stations` | 500+ | Metro/local station details with GPS |
| `schedule_station_names` | 1,000+ | Station name variants |
| `schedule_lines` | 20+ | Metro/local route lines |
| `schedule_platform_sequence` | 100+ | Platform ordering per line |
| `schedule_trip_calendar` | 200+ | Which days each schedule runs |

### Pricing & Classes (4 collections)
| Collection | Documents | Description |
|---|---|---|
| `ticket_classes` | 30+ | Coach class definitions (1A, 2A, 3A, SL, GEN, etc.) |
| `catering_charges` | 100+ | Food charges by class and train type |
| `convenience_fees` | 100+ | Booking convenience fees |
| `service_tax` | 100+ | Tax applicability per class |

### User / Runtime (10 collections)
These collections have **no data** — they are schema-only collections designed to be populated when users interact with the app (PNR tracking, search history, location alarms, etc.). Their schemas are documented in [`empty_schemas.md`](empty_schemas.md).

---

## 🖥️ Interactive Showcase Website

A **React + Vite** frontend with an **Express + MongoDB** backend:

### Process Showcase (`/`)
Interactive documentation of the entire reverse engineering and web scraping pipeline:
- Data pipeline visualization (APK → ADB → 7-Zip → JADX → Python → Scraping → MongoDB)
- Results dashboard with key metrics
- 8 detailed sections covering RE concepts, scraping techniques, binary format specs, tools used
- Code blocks, binary format diagrams, and highlight boxes

### Data Explorer (`/explorer`)
Live MongoDB collection browser:
- Stats dashboard showing total collections, documents, and data source
- Collections grouped by category with document counts and badges
- Click any collection → paginated data table with search functionality
- Empty collections display their schema definitions (field names, types, primary keys)
- Source attribution for each collection

### Running the Website

```bash
cd website
npm install          # First time only
npm run dev          # Starts API + frontend, auto-opens browser
```

This single command starts both the Express API server (port 3001) and the Vite React frontend (port 5173) using `concurrently`.

#### MongoDB Configuration

Edit `website/.env` to switch between local and cloud:

```env
# Local MongoDB (default)
MONGO_URI=mongodb://localhost:27017

# Atlas Cloud
# MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net
```

---

## 🛠️ Tech Stack

| Component | Technology | Purpose |
|---|---|---|
| Binary Decoding | Python 3 (`struct`, `sqlite3`) | Parse Big Endian binary, map GIDs |
| Web Scraping | Selenium + headless Chrome | JS-rendered route tables |
| HTTP Scraping | Python `requests` | erail.in API for running days |
| Concurrency | `ThreadPoolExecutor` | 5 parallel workers |
| Database | MongoDB + `pymongo` | Document storage |
| Website Frontend | React + Vite + Lucide Icons | Interactive UI |
| Website Backend | Express.js + MongoDB driver | REST API |
| Decompiler | JADX | APK → Java source |
| APK Extraction | ADB + 7-Zip | Device → PC → assets |

---

## 📁 Project Structure

```
RailWayData/
├── Railway_data/
│   ├── reverse_engineering/
│   │   └── decode_ladoo.py          # Binary decoder script
│   ├── scraping/
│   │   ├── scrape_running_days.py   # erail.in API scraper
│   │   └── scrape_train_routes.py   # Selenium route scraper
│   ├── filling_gaps/
│   │   ├── fill_from_datameet.py    # datameet integration
│   │   ├── fill_ac_type.py          # AC type enrichment
│   │   └── fill_station_zones.py    # Zone mapping
│   └── seeding/                     # DB seeding utilities
├── website/
│   ├── server.js                    # Express API (embedded schemas)
│   ├── .env                         # MongoDB connection config
│   ├── src/
│   │   ├── pages/
│   │   │   ├── ProcessPage.jsx      # RE & scraping documentation
│   │   │   └── ExplorerPage.jsx     # Collection browser
│   │   ├── components/
│   │   │   └── Navbar.jsx           # Navigation
│   │   ├── App.jsx                  # React Router
│   │   └── index.css                # Light glassmorphism theme
│   └── package.json
├── base/                            # Original APK assets (gitignored)
├── reverse_engineering_documentation.md
├── data_collection_documentation.md
├── database_analysis.md
├── railway_schemas.md
├── empty_schemas.md
└── README.md
```

---

## 📖 Documentation

| Document | Description |
|---|---|
| [Reverse Engineering Documentation](reverse_engineering_documentation.md) | Complete RE process — APK extraction, JADX usage, binary format specs, decoder implementation |
| [Data Collection Documentation](data_collection_documentation.md) | Scraping pipeline, MongoDB schema details, system architecture |
| [Database Analysis](database_analysis.md) | Collection stats, field coverage percentages, API endpoint recommendations |
| [Railway Schemas](railway_schemas.md) | Complete field-level schema for all 35 collections with sample data |
| [Empty Schemas](empty_schemas.md) | Schema definitions for runtime-only collections |

---

## 🔗 Related

This project is part of the larger **RAC (Railway Allocation & Confirmation)** system, which uses this data for train seat allocation analysis, PNR prediction, and passenger analytics.

---

## 📄 License

Educational project. Train schedule data is public information published by Indian Railways.
