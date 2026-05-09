# FloodMedic Backend API

The centralized Flask API running on port 5001. Designed to decouple the database logic from the frontend, allowing multiple clients (Web and Android) to sync data consistently.

## Setup
```bash
cd backend_api
pip install -r requirements.txt
python database.py
python app.py
```

## Features
- **Health Check**: Validates API status.
- **Reporting System**: Accepts road condition reports, prevents duplicates via UUIDs.
- **Triage Logic**: Rule-based categorization of emergency severity.
- **Offline Sync**: Accepts bulk uploads of locally cached reports.
- **Facility Discovery**: Haversine formula based distance calculation to find nearest open hospitals.
