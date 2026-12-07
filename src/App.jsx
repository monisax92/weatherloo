import { useEffect, useState, useCallback, useRef } from 'react';
import { fetchWeather } from './api';
import { toSavedCity } from './helpers';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useWeatherTab } from './hooks/useWeatherTab';
import SearchBox from './components/SearchBox';
import WeatherDetails from './components/WeatherDetails';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBox from './components/ErrorBox';
import ToggleSwitch from './components/ToggleSwitch';
import CityList from './components/CityList';
import AppLayout from './components/AppLayout';
import WeatherBackground from './components/WeatherBackground';

const MAX_RECENT = 5;

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [isMetric, setIsMetric] = useLocalStorage('metricSystem', true); // C/kmh vs F/mph
  const [isLight, setIsLight] = useLocalStorage('themeMode', true); // Light vs Dark
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const [recent, setRecent] = useLocalStorage('recent', []);

  const requestRef = useRef(null);

  useWeatherTab(weatherInfo, isMetric);

  const onSearch = useCallback(
    async (city) => {
      requestRef.current?.abort();
      const controller = new AbortController();
      requestRef.current = controller;

      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchWeather(city, controller.signal);
        const location = typeof city === 'string' ? data.location : {...data.location, name: city.name, region: city.region ?? data.location.region, country: city.country, lat: city.lat, lon: city.lon};
        const currentCity = toSavedCity(location);

        setRecent((prev) =>
          [currentCity, ...prev.filter((c) => c.id !== currentCity.id)].slice(
            0,
            MAX_RECENT,
          ),
        );
        setWeatherInfo({...data, location});
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    },
    [setRecent],
  );

  useEffect(() => {
    if (!('geolocation' in navigator)) return;

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (requestRef.current) return; // user already searched, don't override
        onSearch(`${coords.latitude},${coords.longitude}`);
      },
      (err) => console.warn('Geolocation error:', err),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 },
    );
  }, [onSearch]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', !isLight);
  }, [isLight]);

  const handleRemoveFavorite = (id) => {
    setFavorites((prev) => prev.filter((city) => city.id !== id));
  };

  const toggleFavorite = (city) => {
    setFavorites((prev) =>
      prev.some((c) => c.id === city.id)
        ? prev.filter((c) => c.id !== city.id)
        : [...prev, city],
    );
  };

  // remove recent by id
  const handleRemoveRecent = (id) => {
    setRecent((prev) => prev.filter((city) => city.id !== id));
  };

  // if the user picked another place (by list or map), drop whatever was half-typed in search box
  const pickPlace = (place) => {
    setSearchTerm('');
    onSearch(place);
  };

  const selectCity = (city) => pickPlace({lat: city.lat, lon: city.lon, name: city.city, region: city.region, country: city.country});

  const reorderFavorites = (from, to) => {
    setFavorites((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  return (
    <>
      <WeatherBackground weatherInfo={weatherInfo} />
      <AppLayout
        main={
          <div className='flex flex-1 flex-col'>
            <h1 className='main-title bg-blue-500/80 dark:bg-blue-900/80 rounded-2xl text-3xl sm:text-4xl md:text-5xl mb-6 p-4 text-center text-gray-900 font-bold tracking-wide shadow-lg  dark:text-gray-300'>
              Weatherloo
            </h1>
            <SearchBox searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSearch={onSearch} setError={setError} />
            {isLoading && (
              <div className='flex mt-10 items-center justify-center'>
                <LoadingSpinner />
              </div>
            )}
            {error && <ErrorBox message={error} />}
            {!weatherInfo && !isLoading && !error && (
              <p className='mt-10 text-center text-lg mx-auto w-fit rounded-lg bg-blue-100/80 dark:bg-gray-800/80 px-3 py-1'>
                Search for a city to see the weather, or allow location access to
                see it for where you are.
              </p>
            )}
            {weatherInfo && (
              <WeatherDetails
                weatherInfo={weatherInfo}
                isMetric={isMetric}
                isLight={isLight}
                isLoading={isLoading}
                onSearch={onSearch}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onPickPlace={pickPlace}
              />
            )}
            <footer className='mt-auto w-full rounded-2xl border border-white/30 bg-blue-100/50 px-4 py-3 text-center text-sm shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-gray-800/50'>
              Weather data by{' '}
              <a href='https://www.weatherapi.com/' className='underline' target='_blank' rel='noreferrer'>
                WeatherAPI.com
              </a>
              , extended forecast and place search by{' '}
              <a href='https://open-meteo.com/' className='underline' target='_blank' rel='noreferrer'>
                Open-Meteo.com
              </a>
            </footer>
          </div>
        }

        aside={
          <div>
            {/* Toggles */}
            <div className='flex flex-col mb-4 md:self-end'>
              {/* Units Toggle */}
              <ToggleSwitch
                optionLeft='°C · km/h'
                optionRight='°F · mph'
                value={isMetric}
                onToggle={setIsMetric}
              />

              {/* Theme Toggle */}
              <ToggleSwitch
                optionLeft='Light'
                optionRight='Dark'
                value={isLight}
                onToggle={setIsLight}
              />
            </div>
            {/* Favorites panel */}
            <CityList
              title='Favorite cities'
              emptyText='No favorites yet'
              cities={favorites}
              onSelect={selectCity}
              onRemove={handleRemoveFavorite}
              onReorder={reorderFavorites}
            />
            <hr className='w-full my-4 border-gray-400 dark:border-blue-300' />
            {/* Recents panel */}
            <CityList
              title='Recent searches'
              emptyText='No recently searched cities yet'
              cities={recent}
              onSelect={selectCity}
              onRemove={handleRemoveRecent}
              onClear={() => setRecent([])}
            />
          </div>
        }
      />
    </>
  );
}

export default App;
