# Empty Collections — Schemas from APK SQLite

## chat_history (0 docs)
*Not found in any SQLite database — runtime-only collection*

## from_to_suggestions (0 docs) — from `whereismytrain.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `from_station` | varchar(10) | No | Yes |
| `to_stations` | TEXT | No | No |

## live_station_history (0 docs)
*Not found in any SQLite database — runtime-only collection*

## location_alarms (0 docs)
*Not found in any SQLite database — runtime-only collection*

## passenger_details (0 docs) — from `userData.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `id` | varchar(126) | No | Yes |
| `name` | varchar(126) | No | No |
| `age` | INT | No | No |
| `gender` | varchar(126) | No | No |
| `meal_preference` | varchar(126) | No | No |
| `berth_preference` | varchar(126) | No | No |
| `passenger_type` | varchar(126) | No | No |
| `opt_child_berth` | INT | No | No |
| `senior_citizen_flag` | INT | No | No |
| `updated_at` | long | No | No |

## pnr_jobs (0 docs)
*Not found in any SQLite database — runtime-only collection*

## pnr_notifications (0 docs)
*Not found in any SQLite database — runtime-only collection*

## pnr_retry (0 docs)
*Not found in any SQLite database — runtime-only collection*

## pnr_status (0 docs) — from `userData.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `pnr` | varchar(20) | No | Yes |
| `pnr_info` | TEXT | No | No |
| `status` | INTEGER | No | No |
| `expiry_timestamp` | long | No | No |

## pnr_updates (0 docs)
*Not found in any SQLite database — runtime-only collection*

## station_aka_info_local (0 docs) — from `whereismytrain.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `station_code` | varchar(20) | No | Yes |
| `title` | varchar(128) | No | Yes |

## station_info_local (0 docs) — from `whereismytrain.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `title` | varchar(128) | No | No |
| `gid` | varchar(10) | No | Yes |

## train_aka_info (0 docs) — from `whereismytrain.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `train_no` | varchar(10) | No | Yes |
| `train_name` | varchar(128) | No | Yes |
| `pop` | INTEGER | No | No |

## train_aka_info_local (0 docs) — from `whereismytrain.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `train_no` | varchar(10) | No | Yes |
| `train_name` | varchar(128) | No | Yes |

## train_history (0 docs) — from `userData.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `train_no` | varchar(10) | No | Yes |
| `src_station` | varchar(20) | No | Yes |
| `dest_station` | varchar(20) | No | Yes |
| `created_at` | long | No | Yes |
| `valid` | INTEGER | No | No |
| `train_name` | varchar(255) | No | No |

## train_info_local (0 docs) — from `whereismytrain.db`
| Field | Type | NotNull | PK |
|-------|------|---------|-----|
| `train_no` | varchar(10) | No | Yes |
| `train_name` | varchar(128) | No | No |
