# Database Schema

## Current MVP Setup
We currently use **SQLite** for the backend API to ensure rapid prototyping and easy setup.

### Tables

**1. `reports`**
- `id` (INTEGER, PK, AI)
- `report_id` (TEXT, UNIQUE, UUID)
- `road_area_name` (TEXT)
- `division`, `district`, `upazila`, `thana` (TEXT)
- `water_level`, `road_status` (TEXT)
- `latitude`, `longitude` (REAL)
- `note`, `priority`, `created_at`, `created_by_role`, `sync_status` (TEXT)

**2. `facilities`**
- `id` (INTEGER, PK, AI)
- `facility_id` (TEXT, UNIQUE)
- `name`, `type` (TEXT)
- `division`, `district`, `upazila`, `thana` (TEXT)
- `latitude`, `longitude` (REAL)
- `status` (TEXT)

**3. `sync_logs`**
- `id` (INTEGER, PK, AI)
- `sync_batch_id` (TEXT)
- `total_reports`, `synced_reports`, `failed_reports` (INTEGER)
- `created_at` (TEXT)

## Future Migration Plan
To support actual map-based routing avoiding flooded areas, SQLite must be replaced with **PostgreSQL** coupled with **PostGIS** and **pgRouting**.
- **PostGIS** provides advanced geospatial queries and intersections.
- **pgRouting** allows real-time dynamic route calculations that bypass nodes dynamically marked as "flooded" by our responder reports.
