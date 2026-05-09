# Offline-First Design Strategy

## Why Offline-First?
In Bangladesh flood zones, cell towers frequently lose power or get submerged. For an emergency app to be reliable, it *must* function locally without relying on real-time internet.

## Web MVP Strategy
- **Service Workers**: PWA allows the web app UI to load without an internet connection.
- **LocalStorage**: `localStorage` caches incident reports locally until a connection is restored.
- **QR Relay**: Generating a QR code of the payload allows phone-to-phone physical data transfer.

## Android Native Strategy
- **Room Database**: Deep integration of a local SQL database caching all inputs.
- **WorkManager**: Defers network requests robustly until conditions (like network availability) are met.
- **Bluetooth/Wi-Fi Direct**: Future enhancements will let phones create local mesh networks to pass encrypted report chunks seamlessly.

## Duplicate Prevention
Using universally unique identifiers (`report_id` UUIDs) on generation means no matter how many hops a report takes, or if multiple phones upload it eventually, the server perfectly deduplicates.

## Security/Privacy
Offline relay focuses entirely on infrastructure data (road conditions, water levels). Sensitive patient triage data is processed locally but not shared in unencrypted public device mesh hops.
