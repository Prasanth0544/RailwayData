import express from 'express';
import cors from 'cors';
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'RailwayData';
const PORT = process.env.PORT || 3001;

// Embedded schema definitions for empty and all collections
const SCHEMAS = {
  catering_charges: {
    source: 'mankatha_part_2',
    fields: [
      { field: 'class_code', type: 'str', sample: 'FC' },
      { field: 'class_name', type: 'str', sample: 'First Class' },
      { field: 'class_type_id', type: 'int', sample: 8 },
      { field: 'train_type', type: 'str', sample: 'Humsafar Express' },
      { field: 'train_type_id', type: 'int', sample: 9 },
      { field: 'charge', type: 'int', sample: 40 },
      { field: 'currency', type: 'str', sample: 'INR' },
      { field: 'charge_category', type: 'str', sample: 'Catering' },
    ],
  },
  chat_history: {
    source: 'Runtime-only — no SQLite schema',
    fields: [],
    description: 'Stores user feedback messages. Populated at runtime when users interact with the app chatbot.',
  },
  coach_positions: {
    source: 'coach_positions.txt',
    fields: [
      { field: 'train_number', type: 'str', sample: '00544' },
      { field: 'rake_type', type: 'str', sample: 'ICF Rake' },
      { field: 'reversal_stations', type: 'Array', sample: '[]' },
      { field: 'coaches', type: 'Array', sample: "['L']" },
      { field: 'total_coaches', type: 'int', sample: 1 },
      { field: 'has_layout', type: 'bool', sample: false },
    ],
  },
  convenience_fees: {
    source: 'mankatha_part_2',
    fields: [
      { field: 'class_code', type: 'str', sample: 'FC' },
      { field: 'class_name', type: 'str', sample: 'First Class' },
      { field: 'class_type_id', type: 'int', sample: 8 },
      { field: 'train_type', type: 'str', sample: 'Humsafar Express' },
      { field: 'train_type_id', type: 'int', sample: 9 },
      { field: 'charge', type: 'int', sample: 45 },
      { field: 'currency', type: 'str', sample: 'INR' },
      { field: 'charge_category', type: 'str', sample: 'Convenience Fee' },
    ],
  },
  from_to_suggestions: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'from_station', type: 'varchar(10)', pk: true, sample: '' },
      { field: 'to_stations', type: 'TEXT', sample: '' },
    ],
    description: 'Search autocomplete cache. Populated when users search for station pairs.',
  },
  live_station_history: {
    source: 'Runtime-only — no SQLite schema',
    fields: [],
    description: 'Stores real-time train location data. Populated when users track trains in the app.',
  },
  location_alarms: {
    source: 'Runtime-only — no SQLite schema',
    fields: [],
    description: 'Station proximity alerts. Triggered when a tracked train nears a station.',
  },
  passenger_details: {
    source: 'userData.db',
    fields: [
      { field: 'id', type: 'varchar(126)', pk: true, sample: '' },
      { field: 'name', type: 'varchar(126)', sample: '' },
      { field: 'age', type: 'INT', sample: '' },
      { field: 'gender', type: 'varchar(126)', sample: '' },
      { field: 'meal_preference', type: 'varchar(126)', sample: '' },
      { field: 'berth_preference', type: 'varchar(126)', sample: '' },
      { field: 'passenger_type', type: 'varchar(126)', sample: '' },
      { field: 'opt_child_berth', type: 'INT', sample: '' },
      { field: 'senior_citizen_flag', type: 'INT', sample: '' },
      { field: 'updated_at', type: 'long', sample: '' },
    ],
    description: 'Passenger profile data. Populated when passengers register or book tickets.',
  },
  platform_direction: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'station_code', type: 'str', sample: 'ABH' },
      { field: 'platform_number', type: 'str', sample: '1' },
      { field: 'prev_station', type: 'str', sample: 'ULNR' },
      { field: 'next_station', type: 'str', sample: 'BUD' },
      { field: 'direction', type: 'str', sample: 'Both' },
    ],
  },
  pnr_jobs: {
    source: 'Runtime-only — no SQLite schema',
    fields: [],
    description: 'Background PNR check scheduler. Created when users add a PNR for automated status tracking.',
  },
  pnr_notifications: {
    source: 'Runtime-only — no SQLite schema',
    fields: [],
    description: 'Push notification records for PNR status changes.',
  },
  pnr_retry: {
    source: 'Runtime-only — no SQLite schema',
    fields: [],
    description: 'Failed PNR check retry queue. Manages automatic retries for PNR lookups.',
  },
  pnr_status: {
    source: 'userData.db',
    fields: [
      { field: 'pnr', type: 'varchar(20)', pk: true, sample: '' },
      { field: 'pnr_info', type: 'TEXT', sample: '' },
      { field: 'status', type: 'INTEGER', sample: '' },
      { field: 'expiry_timestamp', type: 'long', sample: '' },
    ],
    description: 'PNR check results. Stores the latest status for each tracked PNR.',
  },
  pnr_updates: {
    source: 'Runtime-only — no SQLite schema',
    fields: [],
    description: 'PNR status change history. Records every status transition for tracked PNRs.',
  },
  schedule_lines: {
    source: 'schedule.db',
    fields: [
      { field: 'id', type: 'int', sample: 0 },
      { field: 'name', type: 'str', sample: 'Navi Line 1' },
      { field: 'city', type: 'int', sample: 1 },
      { field: 'type', type: 'int', sample: 2 },
      { field: 'metadata', type: 'Array', sample: '[10, 7]...' },
    ],
  },
  schedule_platform_sequence: {
    source: 'schedule.db',
    fields: [
      { field: 'id', type: 'int', sample: 1 },
      { field: 'platform_sequence', type: 'Array', sample: '[10, 1]...' },
    ],
  },
  schedule_station_names: {
    source: 'schedule.db',
    fields: [
      { field: 'station_id', type: 'int', sample: 0 },
      { field: 'name', type: 'str', sample: 'Ghatkopar' },
      { field: 'lang', type: 'int', sample: 0 },
      { field: 'name_type', type: 'int', sample: 0 },
      { field: 'soundex', type: 'str', sample: 'G4318' },
    ],
  },
  schedule_stations: {
    source: 'schedule.db',
    fields: [
      { field: 'id', type: 'int', sample: 0 },
      { field: 'code', type: 'str', sample: 'M-GHT' },
      { field: 'lat', type: 'float', sample: 19.086948 },
      { field: 'lng', type: 'float', sample: 72.908015 },
      { field: 'type_id', type: 'int', sample: 2 },
      { field: 'city', type: 'int', sample: 1 },
    ],
  },
  schedule_stop_times: {
    source: 'schedule.db',
    fields: [
      { field: 'id', type: 'int', sample: 0 },
      { field: 'stop_seq', type: 'int', sample: 0 },
      { field: 'stn_id', type: 'int', sample: 22 },
      { field: 'arr_time_offset', type: 'int', sample: 0 },
      { field: 'dep_time_offset', type: 'int', sample: 0 },
      { field: 'distance', type: 'int', sample: 0 },
      { field: 'is_stopping', type: 'int', sample: 1 },
    ],
  },
  schedule_trip_calendar: {
    source: 'schedule.db',
    fields: [
      { field: 'id', type: 'int', sample: 0 },
      { field: 'running_days_array', type: 'str', sample: '1,1,1,1,1,1,1' },
      { field: 'start_date', type: 'int', sample: 1704067200 },
      { field: 'end_date', type: 'int', sample: 1924905600 },
    ],
  },
  schedule_trips: {
    source: 'schedule.db',
    fields: [
      { field: 'id', type: 'str', sample: 'NMM70001B-21600' },
      { field: 'calendar_id', type: 'int', sample: 0 },
      { field: 'name', type: 'str', sample: 'Belapur Terminal' },
      { field: 'line_id', type: 'int', sample: 0 },
      { field: 'stop_times_id', type: 'int', sample: 0 },
      { field: 'trip_type', type: 'int', sample: 2 },
      { field: 'start_time', type: 'int', sample: 21600 },
    ],
  },
  service_tax: {
    source: 'mankatha_vari',
    fields: [
      { field: 'class_code', type: 'str', sample: 'FC' },
      { field: 'class_name', type: 'str', sample: 'First Class' },
      { field: 'class_type_id', type: 'int', sample: 8 },
      { field: 'train_type', type: 'str', sample: 'Humsafar Express' },
      { field: 'train_type_id', type: 'int', sample: 9 },
      { field: 'tax_applicable', type: 'bool', sample: true },
    ],
  },
  station_aka_info: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'station_code', type: 'str', sample: 'LTT' },
      { field: 'title', type: 'str', sample: 'Lokmanya Tilak Terminus' },
      { field: 'pop', type: 'int', sample: 1143 },
    ],
  },
  station_aka_info_local: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'station_code', type: 'varchar(20)', pk: true, sample: '' },
      { field: 'title', type: 'varchar(128)', pk: true, sample: '' },
    ],
    description: 'Local language aliases for stations. Populated for multilingual support.',
  },
  station_info: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'station_code', type: 'str', sample: 'NDLS' },
      { field: 'title', type: 'str', sample: 'New Delhi' },
      { field: 'gid', type: 'str', sample: '1' },
      { field: 'pop', type: 'int', sample: 1378 },
      { field: 'lat', type: 'float', sample: 28.64177 },
      { field: 'lng', type: 'float', sample: 77.22027 },
      { field: 'city', type: 'str', sample: 'Delhi' },
      { field: 'place_id', type: 'str', sample: 'ChIJ...' },
    ],
  },
  station_info_local: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'title', type: 'varchar(128)', sample: '' },
      { field: 'gid', type: 'varchar(10)', pk: true, sample: '' },
    ],
    description: 'Local language station names. For Hindi/regional language display.',
  },
  station_zones: {
    source: 'kodu + datameet',
    fields: [
      { field: 'station_code', type: 'str', sample: 'NDLS' },
      { field: 'station_name', type: 'str', sample: 'New Delhi' },
      { field: 'zone_id', type: 'int', sample: 9 },
      { field: 'zone', type: 'str', sample: 'NR' },
      { field: 'zone_name', type: 'str', sample: 'Northern Railway' },
    ],
  },
  ticket_classes: {
    source: 'classes_gid.txt + coach_positions',
    fields: [
      { field: 'code', type: 'str', sample: 'L' },
      { field: 'name', type: 'str', sample: 'Locomotive (Engine)' },
      { field: 'category', type: 'str', sample: 'Engine' },
      { field: 'is_bookable', type: 'bool', sample: false },
      { field: 'is_base_class', type: 'bool', sample: false },
      { field: 'type', type: 'str', sample: 'coach_code' },
    ],
  },
  train_aka_info: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'train_no', type: 'varchar(10)', pk: true, sample: '' },
      { field: 'train_name', type: 'varchar(128)', pk: true, sample: '' },
      { field: 'pop', type: 'INTEGER', sample: '' },
    ],
    description: 'Alternate train names for search. Populated for trains with multiple common names.',
  },
  train_aka_info_local: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'train_no', type: 'varchar(10)', pk: true, sample: '' },
      { field: 'train_name', type: 'varchar(128)', pk: true, sample: '' },
    ],
    description: 'Local language train names. For multilingual support.',
  },
  train_history: {
    source: 'userData.db',
    fields: [
      { field: 'train_no', type: 'varchar(10)', pk: true, sample: '' },
      { field: 'src_station', type: 'varchar(20)', pk: true, sample: '' },
      { field: 'dest_station', type: 'varchar(20)', pk: true, sample: '' },
      { field: 'created_at', type: 'long', pk: true, sample: '' },
      { field: 'valid', type: 'INTEGER', sample: '' },
      { field: 'train_name', type: 'varchar(255)', sample: '' },
    ],
    description: 'User train search history. Populated as passengers search for trains.',
  },
  train_info: {
    source: 'whereismytrain.db + erail.in',
    fields: [
      { field: 'train_number', type: 'str', sample: '17225' },
      { field: 'train_name', type: 'str', sample: 'VIJAYAWADA EXP' },
      { field: 'train_type', type: 'str', sample: 'MEX' },
      { field: 'src_station_code', type: 'str', sample: 'NS' },
      { field: 'dest_station_code', type: 'str', sample: 'UBL' },
      { field: 'departure_time', type: 'str', sample: '16.20' },
      { field: 'arrival_time', type: 'str', sample: '11.30' },
      { field: 'running_days', type: 'str', sample: '1111111' },
      { field: 'distance_km', type: 'int', sample: 831 },
      { field: 'total_stops', type: 'int', sample: 28 },
    ],
  },
  train_info_local: {
    source: 'whereismytrain.db',
    fields: [
      { field: 'train_no', type: 'varchar(10)', pk: true, sample: '' },
      { field: 'train_name', type: 'varchar(128)', sample: '' },
    ],
    description: 'Local language train information. For Hindi/regional language support.',
  },
  train_route_decoded: {
    source: 'erail APK ladoo binary',
    fields: [
      { field: 'train_number', type: 'str', sample: '16317' },
      { field: 'source_station', type: 'str', sample: 'CAPE' },
      { field: 'dest_station', type: 'str', sample: 'SVDK' },
      { field: 'departure_time', type: 'str', sample: '14:15' },
      { field: 'total_stops', type: 'int', sample: 65 },
      { field: 'total_distance_km', type: 'float', sample: 3790.0 },
      { field: 'stops', type: 'Array', sample: '[{station_code, arrival, departure...}]' },
    ],
  },
  train_routes: {
    source: 'erail.in (Selenium scraper)',
    fields: [
      { field: 'train_number', type: 'str', sample: '22848' },
      { field: 'source_station', type: 'str', sample: 'LTT' },
      { field: 'dest_station', type: 'str', sample: 'VSKP' },
      { field: 'total_stops', type: 'int', sample: 24 },
      { field: 'total_distance_km', type: 'int', sample: 1651 },
      { field: 'stop_codes', type: 'Array', sample: "['LTT', 'KYN'...]" },
      { field: 'stops', type: 'Array', sample: '[{station_code, station_name...}]' },
      { field: 'scraped_at', type: 'str', sample: '2026-03-11' },
    ],
  },
};

// Collection categories for grouping
const CATEGORIES = {
  'Train Data': ['train_info', 'train_routes', 'train_route_decoded', 'coach_positions', 'train_aka_info', 'train_aka_info_local', 'train_info_local', 'train_history'],
  'Station Data': ['station_info', 'station_zones', 'station_aka_info', 'station_aka_info_local', 'station_info_local', 'platform_direction'],
  'Schedule (Metro/Local)': ['schedule_trips', 'schedule_stop_times', 'schedule_stations', 'schedule_station_names', 'schedule_lines', 'schedule_platform_sequence', 'schedule_trip_calendar'],
  'Pricing & Classes': ['ticket_classes', 'catering_charges', 'convenience_fees', 'service_tax'],
  'User / Runtime': ['passenger_details', 'pnr_status', 'pnr_jobs', 'pnr_notifications', 'pnr_updates', 'pnr_retry', 'chat_history', 'live_station_history', 'location_alarms', 'from_to_suggestions'],
};

let db;

async function connectDB() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  db = client.db(DB_NAME);
  console.log(`✅ Connected to MongoDB: ${MONGO_URI} / ${DB_NAME}`);
}

// GET /api/stats — database overview
app.get('/api/stats', async (req, res) => {
  try {
    const collections = await db.listCollections().toArray();
    let totalDocs = 0;
    const counts = {};
    for (const col of collections) {
      const count = await db.collection(col.name).countDocuments();
      counts[col.name] = count;
      totalDocs += count;
    }
    res.json({
      totalCollections: collections.length,
      totalDocuments: totalDocs,
      dataSource: MONGO_URI.includes('mongodb+srv') ? 'Atlas Cloud' : 'Local MongoDB',
      dbName: DB_NAME,
      counts,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/collections — list with counts and categories
app.get('/api/collections', async (req, res) => {
  try {
    const collections = await db.listCollections().toArray();
    const result = [];
    for (const col of collections) {
      const count = await db.collection(col.name).countDocuments();
      let category = 'Other';
      for (const [cat, names] of Object.entries(CATEGORIES)) {
        if (names.includes(col.name)) { category = cat; break; }
      }
      const schema = SCHEMAS[col.name] || null;
      result.push({
        name: col.name,
        count,
        category,
        source: schema?.source || 'Unknown',
        hasSchema: !!schema,
        description: schema?.description || null,
      });
    }
    result.sort((a, b) => a.name.localeCompare(b.name));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/collections/:name — paginated docs
app.get('/api/collections/:name', async (req, res) => {
  try {
    const { name } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const search = req.query.search || '';
    const skip = (page - 1) * limit;

    const collection = db.collection(name);
    const totalDocs = await collection.countDocuments();

    let query = {};
    if (search) {
      // Simple text search across string fields
      const sample = await collection.findOne();
      if (sample) {
        const orConditions = [];
        for (const [key, val] of Object.entries(sample)) {
          if (typeof val === 'string' && key !== '_id') {
            orConditions.push({ [key]: { $regex: search, $options: 'i' } });
          }
        }
        if (orConditions.length > 0) query = { $or: orConditions };
      }
    }

    const docs = await collection.find(query).skip(skip).limit(limit).toArray();
    const filteredCount = search ? await collection.countDocuments(query) : totalDocs;

    res.json({
      name,
      totalDocs,
      filteredCount,
      page,
      limit,
      totalPages: Math.ceil(filteredCount / limit),
      docs,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/collections/:name/schema
app.get('/api/collections/:name/schema', async (req, res) => {
  try {
    const { name } = req.params;
    const schema = SCHEMAS[name];
    const count = await db.collection(name).countDocuments();

    if (schema) {
      res.json({ name, count, ...schema });
    } else {
      // try to infer schema from a sample document
      const sample = await db.collection(name).findOne();
      if (sample) {
        const fields = Object.entries(sample)
          .filter(([k]) => k !== '_id')
          .map(([k, v]) => ({
            field: k,
            type: Array.isArray(v) ? 'Array' : typeof v,
            sample: Array.isArray(v) ? `Array(${v.length})` : String(v).slice(0, 50),
          }));
        res.json({ name, count, source: 'Inferred from sample document', fields });
      } else {
        res.json({ name, count: 0, source: 'Unknown', fields: [], description: 'Empty collection — no schema information available.' });
      }
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 API server running on http://localhost:${PORT}`);
  });
}).catch(console.error);
