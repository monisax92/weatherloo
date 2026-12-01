import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const KEY = import.meta.env.VITE_CARTO_KEY;
const TILES = {
  light: `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${KEY}`,
  dark: `https://basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=${KEY}`,
};

function FlyToLocation({ lat, lon, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lon], zoom, { duration: 1 });
  }, [map, lat, lon, zoom]);
  return null;
}

export default function MapView({ isLight, lat, lon, city, zoom = 10 }) {
  return (
    <div className='isolate w-full h-64 rounded-2xl overflow-hidden shadow-lg'>
      <MapContainer
        center={[lat, lon]}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url={isLight ? TILES.light : TILES.dark}
          maxZoom={20}
        />
        <Marker position={[lat, lon]} icon={icon}>
          <Popup>{city}</Popup>
        </Marker>
        <FlyToLocation lat={lat} lon={lon} zoom={zoom} />
      </MapContainer>
    </div>
  );
}
