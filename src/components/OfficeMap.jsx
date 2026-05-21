import { useMemo } from 'react';
import { GoogleMap, MarkerF, useJsApiLoader } from '@react-google-maps/api';

/**
 * Lightweight wrapper around <GoogleMap> for the Contact Us page. Accepts a
 * list of `markers` (`{ position, title }`) and draws each one. If the Maps
 * API key is missing we fall back to a static iframe so the page still has
 * a usable map.
 */
const containerStyle = { width: '100%', height: '100%' };

export default function OfficeMap({ markers, zoom = 11 }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY;
  const center = useMemo(
    () => markers[0]?.position ?? { lat: 40, lng: -74 },
    [markers]
  );

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey || '',
    id: 'amergy-google-maps',
  });

  if (!apiKey || loadError) {
    const q = encodeURIComponent(
      markers.map((m) => `${m.position.lat},${m.position.lng}`).join('|') ||
        `${center.lat},${center.lng}`
    );
    return (
      <iframe
        title="Office location map"
        loading="lazy"
        src={`https://www.google.com/maps?q=${q}&z=${zoom}&output=embed`}
        style={containerStyle}
        frameBorder="0"
      />
    );
  }

  if (!isLoaded) {
    return <div className="map-loading">Loading map…</div>;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={zoom}
      options={{ streetViewControl: false, mapTypeControl: false }}
    >
      {markers.map((m, i) => (
        <MarkerF key={i} position={m.position} title={m.title} />
      ))}
    </GoogleMap>
  );
}
