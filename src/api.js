const BASE_URL = 'https://api.weatherapi.com/v1';

async function request(endpoint, params, signal) {
  const query = new URLSearchParams({
    key: import.meta.env.VITE_WEATHER_API_KEY,
    ...params,
  });

  const res = await fetch(`${BASE_URL}/${endpoint}.json?${query}`, { signal });
  const data = await res.json().catch(() => null);

  if (data?.error) throw new Error(data.error.message);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return data;
}

export const fetchWeather = (target, signal) => {
  const q = typeof target === 'string' ? target : `${target.lat},${target.lon}`;
  return request('forecast', { q, days: 3, alerts: 'yes', aqi: 'yes' }, signal);
};

export const searchLocations = (q, signal) => request('search', { q }, signal);
