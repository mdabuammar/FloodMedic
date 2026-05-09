# FloodMedic System Architecture

## Overview
FloodMedic is a multi-platform system connecting Citizens, Responders, and City Officers to ensure safe healthcare routing during floods.

## Core Components
1. **Web App (Flask / Tailwind)**: The user-facing dashboard and portals.
2. **Backend API (Flask / SQLite)**: The centralized data repository and processing layer.
3. **Android App (Kotlin)**: Mobile client optimized for offline-first field reporting.
4. **Offline Relay Network**: Device-to-device mesh logic to bypass internet outages.

## Data Flow
`Citizen/Responder` → `Web or Android Client` → `(Offline Relay if needed)` → `Backend API` → `Database (SQLite -> PostgreSQL)` → `Officer Dashboard`

## Future Integrations
- **NASA IMERG**: Live satellite rainfall data.
- **FFWC**: Flood Forecasting and Warning Centre (Bangladesh) water level feeds.
- **DGHS Registry**: Real-time hospital status and capacity.
- **OpenStreetMap & pgRouting**: Topographical routing to calculate mathematically safe paths.
- **PostgreSQL / PostGIS**: Replacing SQLite for robust geospatial querying.
