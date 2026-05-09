# API Documentation

## Base URL
`http://127.0.0.1:5001/api`

## Endpoints

### 1. GET `/health`
- **Purpose**: Health check for the backend API.
- **Input**: None
- **Output JSON**:
  ```json
  { "status": "online", "service": "FloodMedic Backend API", "version": "1.0.0" }
  ```

### 2. POST `/reports`
- **Purpose**: Submit a new incident report.
- **Input JSON**: `report_id`, `road_area_name`, `division`, `district`, `upazila`, `thana`, `water_level`, `road_status`, `latitude`, `longitude`, `note`, `created_by_role`
- **Output JSON**: `{ "success": true, "message": "Report saved successfully", "report_id": "uuid", "priority": "High" }`

### 3. GET `/reports`
- **Purpose**: Get all submitted reports for dashboard.
- **Input**: None
- **Output JSON**: Array of report objects.

### 4. GET `/reports/<report_id>`
- **Purpose**: Fetch a single report by UUID.
- **Input**: None
- **Output JSON**: Single report object or 404 error.

### 5. PATCH `/reports/<report_id>/status`
- **Purpose**: Update sync status of a report.
- **Input JSON**: `{ "sync_status": "verified" }`
- **Output JSON**: `{ "success": true, "message": "Report status updated successfully" }`

### 6. POST `/triage`
- **Purpose**: Rule-based health urgency triage.
- **Input JSON**: `health_problem`, `patient_type`, `symptoms`, `latitude`, `longitude`
- **Output JSON**: `{ "risk_level": "...", "recommendation": "...", "facility_type": "...", "priority": "..." }`

### 7. POST `/sync/offline-reports`
- **Purpose**: Batch sync offline reports from web/Android clients.
- **Input JSON**: `{ "device_id": "...", "reports": [...] }`
- **Output JSON**: `{ "success": true, "synced": 1, "duplicates_skipped": 0, "message": "Offline reports synced successfully" }`

### 8. GET `/facilities`
- **Purpose**: List all health facilities.
- **Input**: None
- **Output JSON**: Array of facility objects.

### 9. GET `/facilities/nearby`
- **Purpose**: Find facilities near a given coordinate.
- **Input**: Query params `lat` and `lng`.
- **Output JSON**: Array of facility objects sorted by calculated `distance_km`.
