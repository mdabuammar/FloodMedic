# FloodMedic

**Emergency Health Routing System for Bangladesh Floods**

## 1. Project Overview
FloodMedic is a Web + Android emergency flood-health routing system. It helps citizens find safe healthcare routes during floods, allows responders to report flooded or blocked roads, and helps city officers monitor incidents through a dashboard.

## 2. Current Web App Status
The Web MVP is fully built with Flask, Tailwind CSS, Light/Dark mode, and English/Bangla localization. It includes offline-first caching for incident reports.

## 3. Backend API Status
A dedicated Flask REST API running on SQLite handles data synchronization, triage logic, and report storage independently from the web frontend.

## 4. Android App Plan
A future native Android app (Kotlin, Jetpack Compose, Room) is planned for field responders to collect data offline more robustly and establish mesh networks. Documentation is available in the `android/` folder.

## 5. Offline Relay Network
In areas with zero internet connectivity, the system utilizes local storage (Web) and Room DB (Android) to cache reports. Future versions will use Bluetooth Low Energy / Wi-Fi Direct, while the MVP utilizes QR codes for device-to-device physical data relay until internet is reached.

## 6. Folder Structure
```
FloodMedic/
├── android/            # Android app planning and docs
├── backend_api/        # Centralized Flask API
├── data/               # Local JSON datasets
├── shared/             # Shared docs and architecture
├── static/             # Web CSS/JS
├── templates/          # Web HTML templates
└── app.py              # Web App Entry
```

## 7. How to run web app:
```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
*(Runs on http://127.0.0.1:5000)*

## 8. How to run backend API:
```bash
cd backend_api
pip install -r requirements.txt
python app.py
```
*(Runs on http://127.0.0.1:5001)*

## 9. MVP Limitations
- Real NASA/FFWC APIs not connected yet.
- Routing is not fully geospatial yet (using basic distance).
- Android native app not built yet.
- Bluetooth/Wi-Fi Direct relay is future work (MVP uses QR/LocalStorage).
- Current backend uses SQLite instead of PostgreSQL.

## 10. Future Roadmap
- **PostgreSQL / PostGIS**: For robust geospatial databases.
- **pgRouting**: Dynamic shortest-path calculations avoiding flooded nodes.
- **NASA IMERG**: Live satellite rainfall data.
- **FFWC**: Integration with Bangladesh Flood Forecasting.
- **DGHS registry**: Live hospital bed capacities.
- **Android Native App & BLE Relay**: For true mesh networking.
- **Role-based login**: Verified responder systems.
