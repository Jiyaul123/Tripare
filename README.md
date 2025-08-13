# Tripare – SpaceX Launch Explorer (Expo 53)

Maps‑first native experience to explore SpaceX launches and view the launchpad with distance + one‑tap directions.

## Features
- Infinite/paginated list via `/v5/launches/query` (server‑side pagination)
- Client‑side search by mission name
- Pull‑to‑refresh
- Details with launchpad info
- Map tab (default) showing launchpad + current location + distance + directions
- Crisp empty/error/loading states

## Tech
- Expo SDK 53 (managed workflow)
- expo-router, expo-location, react-native-maps
- React Query (@tanstack/react-query) for smooth lists and caching
- TypeScript

## Setup
```bash
npm i # or npm i / yarn
npm expo prebuild --clean # only if you need native projects; not required for dev
npm start
```

> On iOS Simulator, give location permission in Settings for Tripare. On Android, ensure Google Play Services is available for maps.

## Notes
- The SpaceX v5 launch includes a `launchpad` field (v4 id). The details screen fetches the pad from `/v4/launchpads/:id` and renders it on the map.
- Directions use platform URL schemes (`maps:` on iOS, `geo:` on Android).
- Distance calculated with a precise Haversine implementation.


<p align="center">
  <img src="image.png" width="250" />
  <img src="image-1.png" width="250" />
  <img src="image-2.png" width="250" />
  <img src="image-3.png" width="250" />
  <img src="image-4.png" width="250" />
</p>
