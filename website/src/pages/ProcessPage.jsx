import {
  Smartphone, FileCode2, Binary, Globe, Database, Cpu,
  ArrowRight, CheckCircle2, AlertTriangle, Info, Wrench
} from 'lucide-react'

export default function ProcessPage() {
  return (
    <div className="page fade-in">
      {/* Hero */}
      <div className="process-hero glass-static">
        <h1>🔓 Reverse Engineering & Web Scraping</h1>
        <p>
          How we extracted the complete Indian Railways database from a mobile app's binary files
          and enriched it with web scraping — building a 120,000+ document dataset from scratch.
        </p>
      </div>

      {/* Pipeline Visualization */}
      <div className="glass-static" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontWeight: 700 }}>📊 Data Pipeline Overview</h3>
        <div className="pipeline">
          <div className="pipeline-step">
            <div className="pipeline-icon" style={{ background: 'var(--indigo-light)', color: 'var(--indigo)' }}>📱</div>
            <div className="pipeline-step-label">Android Phone</div>
            <div className="pipeline-step-sub">APK source</div>
          </div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step">
            <div className="pipeline-icon" style={{ background: 'var(--teal-light)', color: 'var(--teal)' }}>🔌</div>
            <div className="pipeline-step-label">ADB Pull</div>
            <div className="pipeline-step-sub">USB transfer</div>
          </div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step">
            <div className="pipeline-icon" style={{ background: 'var(--amber-light)', color: 'var(--amber)' }}>📦</div>
            <div className="pipeline-step-label">7-Zip Extract</div>
            <div className="pipeline-step-sub">APK → assets/</div>
          </div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step">
            <div className="pipeline-icon" style={{ background: 'var(--rose-light)', color: 'var(--rose)' }}>🔬</div>
            <div className="pipeline-step-label">JADX Decompile</div>
            <div className="pipeline-step-sub">14,320 classes</div>
          </div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step">
            <div className="pipeline-icon" style={{ background: 'var(--purple-light)', color: 'var(--purple)' }}>🐍</div>
            <div className="pipeline-step-label">Python Decode</div>
            <div className="pipeline-step-sub">Binary → JSON</div>
          </div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step">
            <div className="pipeline-icon" style={{ background: 'var(--sky-light)', color: 'var(--sky)' }}>🌐</div>
            <div className="pipeline-step-label">Web Scraping</div>
            <div className="pipeline-step-sub">erail.in</div>
          </div>
          <div className="pipeline-arrow">→</div>
          <div className="pipeline-step">
            <div className="pipeline-icon" style={{ background: 'var(--teal-light)', color: 'var(--teal)' }}>🍃</div>
            <div className="pipeline-step-label">MongoDB</div>
            <div className="pipeline-step-sub">120K+ docs</div>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="results-grid" style={{ marginBottom: '2rem' }}>
        <div className="result-card glass-static">
          <div className="result-value">10,456</div>
          <div className="result-label">Trains Decoded from Binary</div>
        </div>
        <div className="result-card glass-static">
          <div className="result-value">12,341</div>
          <div className="result-label">Trains Scraped from Web</div>
        </div>
        <div className="result-card glass-static">
          <div className="result-value">9,956</div>
          <div className="result-label">Stations Mapped</div>
        </div>
        <div className="result-card glass-static">
          <div className="result-value">120K+</div>
          <div className="result-label">Total Documents</div>
        </div>
        <div className="result-card glass-static">
          <div className="result-value">35</div>
          <div className="result-label">MongoDB Collections</div>
        </div>
        <div className="result-card glass-static">
          <div className="result-value">~5s</div>
          <div className="result-label">Binary Decode Time</div>
        </div>
      </div>

      {/* Section 1: What is Reverse Engineering */}
      <div className="process-section">
        <div className="section-header">
          <div className="section-number">1</div>
          <div className="section-title">What is Reverse Engineering?</div>
        </div>
        <div className="process-content glass-static">
          <p>
            <strong>Reverse engineering</strong> is the process of analyzing a finished product to understand how it works internally.
            In software, this means taking compiled code (binaries, bytecode) and working backwards to understand the original design, data structures, and algorithms.
          </p>

          <h4>🔍 Types of Analysis</h4>
          <ul>
            <li><strong>Static Analysis:</strong> Examining code/binary without running it — decompiling, disassembling, reading bytecode</li>
            <li><strong>Dynamic Analysis:</strong> Running the software and observing its behavior — debugging, tracing, monitoring I/O</li>
            <li><strong>Data Forensics:</strong> Extracting and interpreting embedded data files — databases, binary blobs, config files</li>
          </ul>

          <h4>⚖️ Legal & Ethical Context</h4>
          <div className="highlight-box info">
            <strong>ℹ️ Important:</strong> Reverse engineering for personal learning, interoperability, and security research is generally protected
            under fair use in many jurisdictions. We used this technique to extract publicly available train schedule data for an educational project.
            The data itself (train schedules, station codes) is public information published by Indian Railways.
          </div>

          <h4>🛠️ Common RE Tools</h4>
          <div className="tool-grid">
            <div className="tool-card">
              <div className="tool-name">JADX</div>
              <div className="tool-desc">Java/Android decompiler</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">Ghidra</div>
              <div className="tool-desc">NSA's binary analysis tool</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">IDA Pro</div>
              <div className="tool-desc">Industry-standard disassembler</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">Frida</div>
              <div className="tool-desc">Dynamic instrumentation</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">Wireshark</div>
              <div className="tool-desc">Network traffic analysis</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">Burp Suite</div>
              <div className="tool-desc">HTTP proxy & inspector</div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: What is Web Scraping */}
      <div className="process-section">
        <div className="section-header">
          <div className="section-number">2</div>
          <div className="section-title">What is Web Scraping?</div>
        </div>
        <div className="process-content glass-static">
          <p>
            <strong>Web scraping</strong> is the automated extraction of data from websites. It involves sending HTTP requests (or using a browser)
            to load web pages, then parsing the HTML to extract structured data.
          </p>

          <h4>📡 Two Approaches</h4>
          <ul>
            <li>
              <strong>HTTP-based (fast):</strong> Send direct HTTP requests, parse HTML/JSON responses.
              Best for static content and APIs. Tools: Python <code>requests</code>, <code>BeautifulSoup</code>, <code>Scrapy</code>.
            </li>
            <li>
              <strong>Browser Automation (powerful):</strong> Control a real browser to handle JavaScript-rendered content.
              Required when data is loaded dynamically. Tools: <code>Selenium</code>, <code>Playwright</code>, <code>Puppeteer</code>.
            </li>
          </ul>

          <h4>⚡ Best Practices</h4>
          <ul>
            <li><strong>Rate Limiting:</strong> Don't overwhelm servers — add delays between requests (0.1-1s)</li>
            <li><strong>Respect robots.txt:</strong> Check what the site allows to be scraped</li>
            <li><strong>User-Agent:</strong> Send a proper User-Agent header to identify yourself</li>
            <li><strong>Error Recovery:</strong> Handle timeouts, retries, and save progress for resumption</li>
            <li><strong>Concurrency:</strong> Use thread pools for parallel scraping, but limit to 3-5 concurrent connections</li>
            <li><strong>Headless Mode:</strong> Run browsers without a visible window for efficiency</li>
          </ul>

          <h4>🧰 Scraping Stack Used in This Project</h4>
          <div className="tool-grid">
            <div className="tool-card">
              <div className="tool-name">Python requests</div>
              <div className="tool-desc">HTTP API calls to erail.in</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">Selenium</div>
              <div className="tool-desc">Headless Chrome automation</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">ThreadPoolExecutor</div>
              <div className="tool-desc">5 parallel workers</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">pymongo</div>
              <div className="tool-desc">MongoDB integration</div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: APK Extraction */}
      <div className="process-section">
        <div className="section-header">
          <div className="section-number">3</div>
          <div className="section-title">APK Extraction from Android Device</div>
        </div>
        <div className="process-content glass-static">
          <p>
            The <strong>"Where is My Train"</strong> app (by Sigmoid Labs, acquired by Google) stores the entire Indian Railways database
            as binary files inside its APK. An APK is just a ZIP archive — we can extract it to access embedded databases and data files.
          </p>

          <h4>📱 Step 1: Enable USB Debugging</h4>
          <div className="code-block">
{`Settings → About Phone → Tap "Build Number" 7 times
  → "You are now a developer!"
Settings → Developer Options → Enable "USB Debugging"`}
          </div>

          <h4>🔌 Step 2: Pull APK via ADB</h4>
          <div className="code-block">
{`# Find the app package
adb shell pm list packages | findstr train
# Result: package:com.whereismytrain.android

# Get APK path & download
adb shell pm path com.whereismytrain.android
adb pull /data/app/.../base.apk    # ~30 MB`}
          </div>

          <h4>📦 Step 3: Extract with 7-Zip</h4>
          <div className="code-block">
{`7z x base.apk -o"RailWayData"

# Key data inside assets/:
base/assets/
├── databases/       ← 6 SQLite databases (trains, stations)
├── train_info/      ← Coach layouts, zone maps, fares
├── t/ladoo          ← 4.6 MB binary route database ⭐
├── explore/         ← Station details (protobuf)
└── data_version.txt ← v7.2.9 (April 2025)`}
          </div>

          <div className="highlight-box warning">
            <strong>🍬 Fun fact:</strong> The Chennai-based dev team named binary files after food and movies — <em>ladoo</em> (sweet),
            <em>boondi</em> (snack), <em>munthiri</em> (cashew), <em>mankatha</em> (Tamil movie), <em>frodo</em> (Lord of the Rings).
            They also reversed string literals to hide filenames: <code>"oodal".reverse()</code> = <code>"ladoo"</code>.
          </div>
        </div>
      </div>

      {/* Section 4: JADX Decompilation */}
      <div className="process-section">
        <div className="section-header">
          <div className="section-number">4</div>
          <div className="section-title">Decompiling with JADX</div>
        </div>
        <div className="process-content glass-static">
          <p>
            JADX converts compiled Android Java code (<code>.dex</code> files) back to readable Java source.
            Loading the APK revealed <strong>14,320 classes</strong> and <strong>81,781 methods</strong>.
          </p>

          <h4>🔎 Search Strategy</h4>
          <p>Using <strong>Ctrl+Shift+F</strong> (Global Text Search), we found critical references:</p>
          <div className="code-block">
{`"ladoo"     → new StringBuilder("oodal").reverse()    // route DB
"boondi"    → new StringBuffer("idnoob").reverse()    // station index
"munthiri"  → new StringBuffer("irihtnum").reverse()  // search index
getAssets().open → which classes load which files
DataInputStream  → binary parser methods`}
          </div>

          <h4>🎯 The Key Discovery: Method G()</h4>
          <p>
            The search led to class <code>defpackage.lxh</code> — the main database access class. Method <code>G()</code> had
            <strong>723 bytecode instructions</strong> and initially <em>failed to decompile</em>:
          </p>
          <div className="code-block">
{`"Method dump skipped, instruction units count: 723"`}
          </div>
          <p>
            <strong>Fix:</strong> In JADX Preferences → "Code comments level" = <strong>DEBUG</strong> + "Show inconsistent code" = <strong>ON</strong>.
            This forced JADX to output the code, revealing the complete binary parser logic.
          </p>
        </div>
      </div>

      {/* Section 5: Binary Format */}
      <div className="process-section">
        <div className="section-header">
          <div className="section-number">5</div>
          <div className="section-title">Ladoo Binary Format Specification</div>
        </div>
        <div className="process-content glass-static">
          <p>
            The <code>ladoo</code> file (4.6 MB) is a sequential list of train records — no file header, no gaps:
          </p>
          <div className="code-block">
{`[Train 16317][Train 16318][Train 16788]... × 10,456 trains`}
          </div>

          <h4>📐 Record Structure (per train)</h4>
          <div className="binary-diagram">
{`HEADER (variable length):
┌─────────────────────────────────────────────────┐
│ int32   train_number      (e.g. 16317)          │ 4 bytes
│ int16   start_date        (packed: Y+M+D)       │ 2 bytes
│ int16   end_date          (packed)               │ 2 bytes
│ uint8   class_flags       (bitmask)              │ 1 byte
│ uint32  packed_info       (depart_mins + ref)    │ 4 bytes
│ uint8   connection_count  (usually 0)            │ 1 byte
│ int16   station_count                            │ 2 bytes
└─────────────────────────────────────────────────┘

STATION RECORDS (14 bytes × station_count):
┌─────────────────────────────────────────────────┐
│ int16   station_gid      (→ SQLite lookup)      │ 2 bytes
│ uint16  time_packed      (delta minutes + flag)  │ 2 bytes
│ uint16  distance_packed  (km × 100)             │ 2 bytes
│ uint16  halt_packed      (halt minutes + flag)   │ 2 bytes
│ int16   s4               (arrival adjustment)    │ 2 bytes
│ int16   s5               (departure adjustment)  │ 2 bytes
│ uint8   coach_byte       (platform info)         │ 1 byte
│ uint8   platform_char    ('!' = none)            │ 1 byte
└─────────────────────────────────────────────────┘`}
          </div>

          <h4>🧮 Key Encoding Techniques</h4>
          <ul>
            <li><strong>Big Endian:</strong> Java's DataInputStream reads bytes most-significant-first. Python: <code>{"struct.unpack('>i', data)"}</code></li>
            <li><strong>GID Mapping:</strong> Stations stored as 2-byte IDs (GID 90 → "CAPE") instead of strings — saves megabytes on mobile</li>
            <li><strong>Date Packing:</strong> 2 bytes hold year (bits 0-6), month (bits 7-10), day (bits 11-15). E.g., 28953 → 2025-02-14</li>
            <li><strong>Bit Packing:</strong> Time delta and halt flag share a single uint16 (bit 0 = flag, bits 1-15 = minutes)</li>
          </ul>

          <div className="highlight-box success">
            <strong>✅ Result:</strong> The Python decoder reads the entire 4.6 MB file in ~5 seconds, extracting 10,456 complete train routes
            with station codes, arrival/departure times, distances, and day numbers.
          </div>
        </div>
      </div>

      {/* Section 6: Web Scraping */}
      <div className="process-section">
        <div className="section-header">
          <div className="section-number">6</div>
          <div className="section-title">Web Scraping — erail.in Enrichment</div>
        </div>
        <div className="process-content glass-static">
          <p>
            The APK data doesn't include running days for long-distance trains. We built two scrapers to fetch
            additional data from <strong>erail.in</strong>:
          </p>

          <h4>📡 Scraper 1: Running Days (HTTP API)</h4>
          <ul>
            <li><strong>Endpoint:</strong> <code>erail.in/rail/getTrains.aspx?TrainNo=XXXXX</code></li>
            <li><strong>Response:</strong> <code>~</code> delimited text with 15+ fields per train</li>
            <li><strong>Concurrency:</strong> 5 threads with 0.1s delay each</li>
            <li><strong>Result:</strong> 12,341 trains enriched with running days, schedules, distances</li>
            <li><strong>Time:</strong> ~20 minutes</li>
          </ul>

          <h4>🌐 Scraper 2: Train Routes (Selenium Browser Automation)</h4>
          <p>
            Route tables on erail.in are rendered by JavaScript — can't be accessed via simple HTTP requests.
            We used <strong>Selenium with headless Chrome</strong>:
          </p>
          <div className="code-block">
{`For each train:
1. Open erail.in in headless Chrome
2. Find txtTrain_no input (not PNR input!)
3. Type train number + click "Find Train" <a> tag
4. Poll DOM every 1s until route table appears
5. Extract stops via JavaScript: station, zone, times, distance
6. Save to MongoDB train_routes collection`}
          </div>
          <ul>
            <li><strong>Workers:</strong> 5 parallel Chrome instances (configurable)</li>
            <li><strong>Error recovery:</strong> Auto-dismiss JS alerts, recreate driver after 5 consecutive failures</li>
            <li><strong>Resumable:</strong> Progress saved to JSON, safe to Ctrl+C and restart</li>
            <li><strong>Result:</strong> ~8,000+ train routes with full stop details</li>
          </ul>

          <h4>🧩 Gap Filling: datameet Open Dataset</h4>
          <div className="highlight-box info">
            After scraping, we filled remaining gaps using
            the <strong>datameet/railways</strong> open dataset from GitHub — adding station city names, GPS coordinates,
            zone mappings, and other metadata to reach near-100% data completeness.
          </div>
        </div>
      </div>

      {/* Section 7: Tools Used */}
      <div className="process-section">
        <div className="section-header">
          <div className="section-number">7</div>
          <div className="section-title">Tools & Technologies Used</div>
        </div>
        <div className="process-content glass-static">
          <div className="tool-grid">
            <div className="tool-card">
              <div className="tool-name">ADB</div>
              <div className="tool-desc">Pull APK from phone over USB</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">7-Zip</div>
              <div className="tool-desc">Extract APK (ZIP archive)</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">JADX</div>
              <div className="tool-desc">Decompile Java bytecode</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">DB Browser</div>
              <div className="tool-desc">Inspect SQLite databases</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">Python 3</div>
              <div className="tool-desc">struct + sqlite3 decoder</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">Selenium</div>
              <div className="tool-desc">Headless Chrome automation</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">MongoDB</div>
              <div className="tool-desc">Document database storage</div>
            </div>
            <div className="tool-card">
              <div className="tool-name">pymongo</div>
              <div className="tool-desc">Python MongoDB driver</div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 8: Key Concepts */}
      <div className="process-section">
        <div className="section-header">
          <div className="section-number">8</div>
          <div className="section-title">Key Concepts Learned</div>
        </div>
        <div className="process-content glass-static">
          <h4>📐 Big Endian Byte Ordering</h4>
          <p>
            A number like 16317 needs 4 bytes. <strong>Big Endian</strong> puts the most significant byte first
            (like how we write numbers — thousands before ones). Java's <code>DataInputStream</code> always uses Big Endian.
          </p>
          <div className="code-block">
{`Big Endian:    00 00 3F BD  → 16317
Little Endian: BD 3F 00 00  → same number, reversed

Python: struct.unpack('>i', data)  # '>' = Big Endian`}
          </div>

          <h4>🗺️ Station GID Mapping</h4>
          <p>
            Binary files use 2-byte GID numbers instead of string station codes. GID 90 = "CAPE", GID 1 = "NDLS".
            Over 10,000+ trains × 50+ stations, this saves <strong>megabytes</strong> — critical for offline mobile apps.
          </p>

          <h4>🧬 String Obfuscation</h4>
          <p>
            Developers reversed string literals to hide file names from casual inspection:
          </p>
          <div className="code-block">
{`"oodal".reverse()    → "ladoo"     (train routes)
"idnoob".reverse()   → "boondi"    (station index)
"irihtnum".reverse() → "munthiri"  (search index)`}
          </div>

          <h4>📊 ETL Pipeline Design</h4>
          <p>
            The entire project follows the classic <strong>Extract → Transform → Load</strong> pattern with three data sources
            (APK extraction, web scraping, open dataset integration), producing a clean MongoDB database with 35 collections
            and consistent schema design.
          </p>
        </div>
      </div>
    </div>
  )
}
