const BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const FORECAST_DAYS = 14;

// WMO weather code -> [description, WeatherAPI icon number]
const WMO = {
  0: ['Clear sky', 113],
  1: ['Mainly clear', 113],
  2: ['Partly cloudy', 116],
  3: ['Overcast', 122],
  45: ['Fog', 248],
  48: ['Fog', 248],
  51: ['Light drizzle', 266],
  53: ['Drizzle', 266],
  55: ['Heavy drizzle', 266],
  56: ['Freezing drizzle', 281],
  57: ['Freezing drizzle', 281],
  61: ['Light rain', 296],
  63: ['Rain', 302],
  65: ['Heavy rain', 308],
  66: ['Freezing rain', 311],
  67: ['Freezing rain', 314],
  71: ['Light snow', 326],
  73: ['Snow', 332],
  75: ['Heavy snow', 338],
  77: ['Snow grains', 326],
  80: ['Light showers', 353],
  81: ['Showers', 356],
  82: ['Heavy showers', 359],
  85: ['Snow showers', 368],
  86: ['Heavy snow showers', 371],
  95: ['Thunderstorm', 389],
  96: ['Thunderstorm with hail', 389],
  99: ['Thunderstorm with hail', 389],
};

export async function fetchExtendedForecast(lat, lon, signal) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: FORECAST_DAYS,
  });

  const res = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!res.ok) throw new Error(`Extended forecast failed (${res.status})`);
  const { daily } = await res.json();

  return daily.time.map((date, i) => {
    const [text, icon] = WMO[daily.weather_code[i]] ?? ['Unknown', 119];
    return {
      date,
      text,
      icon: `https://cdn.weatherapi.com/weather/64x64/day/${icon}.png`,
      maxC: daily.temperature_2m_max[i],
      minC: daily.temperature_2m_min[i],
    };
  });
}
