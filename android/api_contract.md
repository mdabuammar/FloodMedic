# API Contract

Backend Base URL placeholder: `https://your-server.com/api`

## Endpoints

### 1. Health Check
`GET /health`

### 2. Create Report
`POST /reports`

**Sample Request JSON:**
```json
{
  "report_id": "uuid-string",
  "road_area_name": "Mirpur 10",
  "division": "Dhaka",
  "district": "Dhaka",
  "upazila": "Dhaka",
  "thana": "Mirpur",
  "water_level": "High",
  "road_status": "Blocked",
  "latitude": 23.806,
  "longitude": 90.368,
  "note": "Road is fully blocked by flood water",
  "created_by_role": "responder"
}
```

**Sample Response JSON:**
```json
{
  "success": true,
  "message": "Report saved successfully",
  "report_id": "uuid-string",
  "priority": "High"
}
```

### 3. Get Reports
`GET /reports`

### 4. Triage Assessment
`POST /triage`

**Sample Request JSON:**
```json
{
  "health_problem": "Snakebite",
  "patient_type": "Child",
  "symptoms": ["swelling", "pain"],
  "latitude": 23.806,
  "longitude": 90.368
}
```

**Sample Response JSON:**
```json
{
  "risk_level": "Critical",
  "recommendation": "Go to the nearest emergency hospital immediately.",
  "facility_type": "Emergency hospital",
  "priority": "High"
}
```

### 5. Sync Offline Reports
`POST /sync/offline-reports`

**Sample Request JSON:**
```json
{
  "device_id": "demo-device-001",
  "reports": [
    {
      "report_id": "uuid-string",
      "road_area_name": "Mirpur 10",
      "division": "Dhaka",
      "district": "Dhaka",
      "upazila": "Dhaka",
      "thana": "Mirpur",
      "water_level": "High",
      "road_status": "Blocked",
      "latitude": 23.806,
      "longitude": 90.368,
      "note": "Road blocked",
      "created_by_role": "responder"
    }
  ]
}
```

**Sample Response JSON:**
```json
{
  "success": true,
  "synced": 1,
  "duplicates_skipped": 0,
  "message": "Offline reports synced successfully"
}
```

### 6. Get Facilities
`GET /facilities`

### 7. Get Nearby Facilities
`GET /facilities/nearby?lat={lat}&lng={lng}`
