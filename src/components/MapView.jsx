import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useRef, useState } from 'react';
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

function ClickToPick({ onPick }) {
  const timer = useRef(null);

  useMapEvents({
    click(e) {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => onPick(e.latlng), 250);
    },
    // short delay lets a double-click (zoom) cancel it
    dblclick() {
      clearTimeout(timer.current);
    },
  });

  useEffect(() => () => clearTimeout(timer.current), []);
  return null;
}

export default function MapView({ isLight, isLoading, lat, lon, city, onPick, zoom = 10 }) {
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    if(!isLoading) setPicked(null);
  }, [isLoading]);

  const handlePick = (latlng) => {
    const point = latlng.wrap(); // keep lng within -180..180
    setPicked([point.lat, point.lng]);
    onPick(point.lat.toFixed(4), point.lng.toFixed(4));
  };

  return (
    <div className='w-full'>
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
          {picked && isLoading && (
            <Marker position={picked} icon={icon} opacity={0.5} interactive={false} />
          )}
          <FlyToLocation lat={lat} lon={lon} zoom={zoom} />
          <ClickToPick onPick={handlePick} />
        </MapContainer>
      </div>
    </div>
  );
}
