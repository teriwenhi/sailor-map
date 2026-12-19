import { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import './App.css';

maplibregl.setWorkerUrl(maplibreWorkerUrl);

export default function App() {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    // Prevent re-initializing the map in React StrictMode
    if (mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      // Use a free OpenFreeMap style URL, or swap to '/style.json' for your custom Maputnik file
      style: 'https://tiles.openfreemap.org/styles/positron',
      center: [139.7671, 35.6812], // [lng, lat]
      zoom: 12,
    });

    map.addControl(new maplibregl.NavigationControl(), 'top-right');

    map.on('load', () => {
      // 1. Load your GeoJSON file from /public/places.geojson
      map.addSource('places', {
        type: 'geojson',
        data: '/places.geojson',
      });

      // 2. Render each place as a styled circle marker
      map.addLayer({
        id: 'places-layer',
        type: 'circle',
        source: 'places',
        paint: {
          'circle-radius': 10,
          'circle-color': '#e63946',
          'circle-stroke-width': 2.5,
          'circle-stroke-color': '#ffffff',
        },
      });

      // 3. Change cursor to pointer when hovering over a pin
      map.on('mouseenter', 'places-layer', () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'places-layer', () => {
        map.getCanvas().style.cursor = '';
      });

      // 4. Open a popup with a free Directions link on click
      map.on('click', 'places-layer', (e) => {
        const feature = e.features[0];
        const [lng, lat] = feature.geometry.coordinates;
        const { name, station, description, image } = feature.properties;

        const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

        new maplibregl.Popup({ offset: 12 })
          .setLngLat([lng, lat])
          .setHTML(`
            <div style="font-family: system-ui, sans-serif; min-width: 160px;">
              <small style="color: #666; text-transform: uppercase;">${station || 'Place'}</small>
              <h3 style="margin: 4px 0;">${name}</h3>
              ${image ? `<img src="${image}" alt="${name}" style="max-width: 100%; height: auto; margin-bottom: 8px;" />` : ''}
              <p style="margin: 0 0 8px; font-size: 13px;">${description || ''}</p>
              <a href="${directionsUrl}" target="_blank" rel="noopener noreferrer"
                 style="color: #1d4ed8; font-weight: 600; text-decoration: none;">
                Get Directions →
              </a>
            </div>
          `)
          .addTo(map);
      });
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return <div ref={mapContainer} className="map-container" />;
}