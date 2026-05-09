# Offline Relay Network Plan

## Concept
In flood zones, cellular networks often fail. The Offline Relay Network allows responders to collect data offline and pass it device-to-device until one device connects to the internet.

## Architecture
1. **Local Storage**: Room Database on Android caches reports.
2. **UUIDs**: Every report generates a unique `report_id` to prevent duplicate entries on the server.
3. **Sync Status**: 
   - `pending`: Local only.
   - `relayed`: Passed to another offline device, but not yet online.
   - `synced`: Confirmed received by backend API.

## Implementation Steps
### Phase 1: MVP (Web/Android)
- **Local Caching**: `localStorage` in Web, Room in Android.
- **Background Sync**: WorkManager auto-syncs when network returns.
- **QR Relay**: App generates a QR code from JSON payload. Second device scans it and saves it locally.

### Phase 2: Future Relay (Android)
- **Technologies**: Bluetooth Low Energy (BLE), Wi-Fi Direct, Google Nearby Connections API.
- **Flow**: App scans for nearby devices running FloodMedic. Automatically transfers pending reports.
- **Security & Privacy**: Payloads are signed. No personal citizen data in public relay, only anonymized aggregate or infrastructure data.

## Duplicate Prevention
Server strictly uses `report_id` to `INSERT IGNORE` or update. Multiple responders syncing the same relayed report will safely deduplicate.
