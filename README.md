# Weatherloo

A weather app with a 12-day forecast, location search with autocomplete, and a map. Built with React.

## Features

- Search for any city, with autocomplete suggestions
- Automatic weather for your current location (if you allow it)
- Current conditions, wind, humidity, UV index, sunrise and sunset
- Multi-day forecast
- Map showing the displayed location
- °C / km/h and °F / mph toggle
- Light and dark mode
- Favorite and recently searched cities, saved in the browser (no account needed)

## Tech stack

React 19, Vite, Tailwind CSS, Leaflet (react-leaflet), WeatherAPI.com, Open-Meteo.

## Getting started

1. Clone the repo and install dependencies:

   ```
   npm install
   ```

2. Create a `.env` file in the project root (see `.env.example`):

   ```
   VITE_WEATHER_API_KEY=your_weatherapi_key
   VITE_CARTO_KEY=your_carto_basemaps_key
   ```

   - WeatherAPI key: free at [weatherapi.com](https://www.weatherapi.com/)
   - CARTO basemaps key: free at [carto.com/basemaps/apikey](https://carto.com/basemaps/apikey)

3. Start the dev server:

   ```
   npm run dev
   ```

## Credits

Weather data by [WeatherAPI.com](https://www.weatherapi.com/). Extended forecast and place search by [Open-Meteo.com](https://open-meteo.com/). Map tiles by [CARTO](https://carto.com/), map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.