# UI Flow

## 1. Citizen Flow
Open app → Select language → Enter location → Choose health problem → Get urgency level via local/remote triage → Get safe facility recommendation and route.

## 2. Responder Flow
Open app → Report flooded road (division, district, upazila, water level, status) → App attempts to sync. If offline, save locally via Room DB → Sync automatically when online via WorkManager.

## 3. QR Relay Flow
Create report offline → Internet unavailable → Generate QR code of report data → Another responder scans QR → Report saved on second phone → Second phone syncs when it finds internet.

## 4. Future Bluetooth Relay Flow
Phone discovers nearby FloodMedic devices (Nearby Connections / BLE) → Transfers unsynced reports seamlessly → Uses UUID `report_id` to prevent duplicates → Syncs when internet returns.
