# FloodMedic Android App

## Overview
The Android app provides a mobile-first, offline-capable interface for citizens and emergency responders during floods.

## Why Android?
In flood-affected areas of Bangladesh, internet access is often unstable or completely lost. An Android app allows us to build offline-first data collection and a device-to-device relay network.

## Recommended Stack
- **Language**: Kotlin
- **UI**: Jetpack Compose
- **Local DB**: Room Database
- **Networking**: Retrofit
- **Background Tasks**: WorkManager
- **Preferences**: DataStore
- **Maps**: MapLibre or Google Maps
- **Relay**: QR Code generator/scanner, Nearby Connections API, Bluetooth Low Energy (BLE), Wi-Fi Direct

## Main Screens
1. **Splash & Language**: Select English or Bangla.
2. **Home**: Quick actions (Find Route, Report Incident).
3. **Citizen Safe Route**: Enter health emergency, get safe routing.
4. **Report Incident**: Responders report flooded roads.
5. **Offline Reports**: View reports waiting to sync.
6. **QR Relay**: Display/scan QR to pass reports device-to-device.
7. **Dashboard-Lite**: Quick stats for officers.
8. **Settings**: Profile, language, relay preferences.

## Future Relay Network
When internet is down, responders will sync reports via Bluetooth, Wi-Fi Direct, or by scanning QR codes. Once any device in the mesh finds internet, all relayed reports sync to the central server.
