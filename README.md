# Sailor Map

A React and MapLibre map of locations in Tokyo. Place data is loaded from
`public/places.geojson`; selecting a marker shows its details and a Google Maps
directions link.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

To test from an iPhone on the same Wi-Fi network, run:

```bash
npm run dev -- --host 0.0.0.0
```

Then open `http://<your-computer-ip>:5173` in Safari. Keep the dev server
running while testing.

## Checks

```bash
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`.

## Map data

Add or edit locations in `public/places.geojson`. It must be a GeoJSON
`FeatureCollection` of `Point` features. Coordinates use
`[longitude, latitude]`; each feature should have a unique `id` and `name`,
`station`, and `description` properties.

## Map tiles

The map uses MapLibre GL JS and the OpenFreeMap Positron style. An internet
connection is required to load the base map. Map attribution is displayed in
the map controls.
