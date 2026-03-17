# RailwayData Database Schema (35 collections)

## catering_charges (34 docs)
| Field | Type | Sample |
|-------|------|--------|
| `class_code` | str | FC |
| `class_name` | str | First Class |
| `class_type_id` | int | 8 |
| `train_type` | str | Humsafar Express |
| `train_type_id` | int | 9 |
| `charge` | int | 40 |
| `currency` | str | INR |
| `charge_category` | str | Catering |

## chat_history (0 docs)
*Runtime-only collection — no SQLite schema*

## coach_positions (12,444 docs)
| Field | Type | Sample |
|-------|------|--------|
| `train_number` | str | 00544 |
| `rake_type` | str | ICF Rake |
| `reversal_stations` | Array(0) | [] |
| `coaches` | Array(1) | ['L'] |
| `total_coaches` | int | 1 |
| `has_layout` | bool | False |

## convenience_fees (31 docs)
| Field | Type | Sample |
|-------|------|--------|
| `class_code` | str | FC |
| `class_name` | str | First Class |
| `class_type_id` | int | 8 |
| `train_type` | str | Humsafar Express |
| `train_type_id` | int | 9 |
| `charge` | int | 45 |
| `currency` | str | INR |
| `charge_category` | str | Convenience Fee |

## from_to_suggestions (0 docs) — from `whereismytrain.db`
| Field | Type | PK |
|-------|------|----|
| `from_station` | varchar(10) | Yes |
| `to_stations` | TEXT | No |

## live_station_history (0 docs)
*Runtime-only collection — no SQLite schema*

## location_alarms (0 docs)
*Runtime-only collection — no SQLite schema*

## passenger_details (0 docs) — from `userData.db`
| Field | Type | PK |
|-------|------|----|
| `id` | varchar(126) | Yes |
| `name` | varchar(126) | No |
| `age` | INT | No |
| `gender` | varchar(126) | No |
| `meal_preference` | varchar(126) | No |
| `berth_preference` | varchar(126) | No |
| `passenger_type` | varchar(126) | No |
| `opt_child_berth` | INT | No |
| `senior_citizen_flag` | INT | No |
| `updated_at` | long | No |

## platform_direction (351 docs)
| Field | Type | Sample |
|-------|------|--------|
| `station_code` | str | ABH |
| `platform_number` | str | 1 |
| `prev_station` | str | ULNR |
| `next_station` | str | BUD |
| `direction` | str | Both |

## pnr_jobs (0 docs)
*Runtime-only collection — no SQLite schema*

## pnr_notifications (0 docs)
*Runtime-only collection — no SQLite schema*

## pnr_retry (0 docs)
*Runtime-only collection — no SQLite schema*

## pnr_status (0 docs) — from `userData.db`
| Field | Type | PK |
|-------|------|----|
| `pnr` | varchar(20) | Yes |
| `pnr_info` | TEXT | No |
| `status` | INTEGER | No |
| `expiry_timestamp` | long | No |

## pnr_updates (0 docs)
*Runtime-only collection — no SQLite schema*

## schedule_lines (43 docs)
| Field | Type | Sample |
|-------|------|--------|
| `id` | int | 0 |
| `name` | str | Navi Line 1 |
| `city` | int | 1 |
| `type` | int | 2 |
| `metadata` | Array(18) | [10, 7]... |

## schedule_platform_sequence (237 docs)
| Field | Type | Sample |
|-------|------|--------|
| `id` | int | 1 |
| `platform_sequence` | Array(3) | [10, 1]... |

## schedule_station_names (778 docs)
| Field | Type | Sample |
|-------|------|--------|
| `station_id` | int | 0 |
| `name` | str | Ghatkopar |
| `lang` | int | 0 |
| `name_type` | int | 0 |
| `soundex` | str | G4318 |
| `soundex_index` | str | 0,3,4,6,8 |

## schedule_stations (778 docs)
| Field | Type | Sample |
|-------|------|--------|
| `id` | int | 0 |
| `code` | str | M-GHT |
| `lat` | float | 19.086948 |
| `lng` | float | 72.908015 |
| `type_id` | int | 2 |
| `city` | int | 1 |
| `metadata` | Array(3) | [10, 1]... |

## schedule_stop_times (35,950 docs)
| Field | Type | Sample |
|-------|------|--------|
| `id` | int | 0 |
| `stop_seq` | int | 0 |
| `stn_id` | int | 22 |
| `arr_time_offset` | int | 0 |
| `dep_time_offset` | int | 0 |
| `distance` | int | 0 |
| `is_stopping` | int | 1 |
| `metadata` | Array(0) | [] |

## schedule_trip_calendar (25 docs)
| Field | Type | Sample |
|-------|------|--------|
| `id` | int | 0 |
| `running_days_array` | str | 1,1,1,1,1,1,1 |
| `start_date` | int | 1704067200 |
| `end_date` | int | 1924905600 |

## schedule_trips (25,826 docs)
| Field | Type | Sample |
|-------|------|--------|
| `id` | str | NMM70001B-21600 |
| `calendar_id` | int | 0 |
| `name` | str | Belapur Terminal |
| `line_id` | int | 0 |
| `stop_times_id` | int | 0 |
| `trip_type` | int | 2 |
| `start_time` | int | 21600 |
| `metadata` | Array(2) | [8, 1] |

## service_tax (27 docs)
| Field | Type | Sample |
|-------|------|--------|
| `class_code` | str | FC |
| `class_name` | str | First Class |
| `class_type_id` | int | 8 |
| `train_type` | str | Humsafar Express |
| `train_type_id` | int | 9 |
| `tax_applicable` | bool | True |

## station_aka_info (775 docs)
| Field | Type | Sample |
|-------|------|--------|
| `station_code` | str | LTT |
| `title` | str | Lokmanya Tilak Terminus |
| `pop` | int | 1143 |

## station_aka_info_local (0 docs) — from `whereismytrain.db`
| Field | Type | PK |
|-------|------|----|
| `station_code` | varchar(20) | Yes |
| `title` | varchar(128) | Yes |

## station_info (9,956 docs)
| Field | Type | Sample |
|-------|------|--------|
| `station_code` | str | NDLS |
| `title` | str | New Delhi |
| `gid` | str | 1 |
| `pop` | int | 1378 |
| `lat` | float | 28.64177 |
| `lng` | float | 77.22027 |
| `uber_available` | int | 0 |
| `title_soundex` | str | N2 D5 |
| `title_soundex_index` | str | 0,2 0,2 |
| `wifi_station` | int | 1 |
| `city` | str |  |
| `lines` | str |  |
| `place_id` | str | ChIJBXs6ETz9DDkRFllm4f46kfg |

## station_info_local (0 docs) — from `whereismytrain.db`
| Field | Type | PK |
|-------|------|----|
| `title` | varchar(128) | No |
| `gid` | varchar(10) | Yes |

## station_zones (10,760 docs)
| Field | Type | Sample |
|-------|------|--------|
| `station_code` | str | NDLS |
| `station_name` | str | New Delhi |
| `zone_id` | int | 9 |
| `zone` | str | NR |
| `zone_name` | str | Northern Railway |
| `zone_mapping` | str | 9 |
| `zone_mapping_name` | str | Northern Railway |

## ticket_classes (63 docs)
| Field | Type | Sample |
|-------|------|--------|
| `code` | str | L |
| `name` | str | Locomotive (Engine) |
| `category` | str | Engine |
| `is_bookable` | bool | False |
| `is_base_class` | bool | False |
| `type` | str | coach_code |

## train_aka_info (0 docs) — from `whereismytrain.db`
| Field | Type | PK |
|-------|------|----|
| `train_no` | varchar(10) | Yes |
| `train_name` | varchar(128) | Yes |
| `pop` | INTEGER | No |

## train_aka_info_local (0 docs) — from `whereismytrain.db`
| Field | Type | PK |
|-------|------|----|
| `train_no` | varchar(10) | Yes |
| `train_name` | varchar(128) | Yes |

## train_history (0 docs) — from `userData.db`
| Field | Type | PK |
|-------|------|----|
| `train_no` | varchar(10) | Yes |
| `src_station` | varchar(20) | Yes |
| `dest_station` | varchar(20) | Yes |
| `created_at` | long | Yes |
| `valid` | INTEGER | No |
| `train_name` | varchar(255) | No |

## train_info (12,813 docs)
| Field | Type | Sample |
|-------|------|--------|
| `train_name` | str | Panvel Junction TEST FOR CCLMS |
| `train_type` | str | MEX |
| `title_soundex` | str | P725 J7347 T34 F8 C563 |
| `title_soundex_index` | str | 0,2,3,5 0,2,3,4,7 0,2,3 0,2 0,2,3,4 |
| `classes` | int | 0 |
| `pop` | int | 0 |
| `city` | str | Mumbai |
| `line` | str | C |
| `speed_type` | str | S |
| `ac_type` | str | [0, 0, 0, 0, 0, 0, 0, 0] |
| `ladies_special` | str | [0, 0, 0, 0, 0, 0, 0, 0] |
| `num_cars` | int | 12 |
| `arrival_time` | str | 05.25 |
| `data_source` | str | erail.in |
| `departure_time` | str | 04.10 |
| `dest_station_code` | str | DRD |
| `dest_station_name` | str | Dahanu Road |
| `distance_km` | int | 64 |
| `duration` | str | 01.15 |
| `running_days` | str | 1111111 |
| `running_days_text` | str | Daily |
| `src_station_code` | str | VR |
| `src_station_name` | str | Virar |
| `total_stops` | int | 2 |
| `train_category` | str | SUBURBAN SPECIAL |
| `train_number` | str | 00001 |

## train_info_local (0 docs) — from `whereismytrain.db`
| Field | Type | PK |
|-------|------|----|
| `train_no` | varchar(10) | Yes |
| `train_name` | varchar(128) | No |

## train_route_decoded (10,456 docs)
| Field | Type | Sample |
|-------|------|--------|
| `train_number` | str | 16317 |
| `source_station` | str | CAPE |
| `dest_station` | str | SVDK |
| `departure_time` | str | 14:15 |
| `total_stops` | int | 65 |
| `total_points` | int | 114 |
| `start_date` | str | 2025-02-14 |
| `end_date` | NoneType | None |
| `variant_ref` | NoneType | None |
| `class_flags` | int | 16 |
| `source` | str | erail_apk_ladoo |
| `stops` | Array(65) | [{station_code, gid, arrival, departure...}] |
| `all_points` | Array(114) | [{station_code, gid, arrival, departure...}] |
| `total_distance_km` | float | 3790.0 |

## train_routes (12,341 docs)
| Field | Type | Sample |
|-------|------|--------|
| `train_number` | str | 22848 |
| `dest_station` | str | VSKP |
| `scraped_at` | str | 2026-03-11 17:35:46 |
| `source` | str | erail.in |
| `source_station` | str | LTT |
| `stop_codes` | Array(24) | ['LTT', 'KYN']... |
| `stops` | Array(24) | [{seq, station_code, station_name, zone...}] |
| `total_distance_km` | int | 1651 |
| `total_stops` | int | 24 |
