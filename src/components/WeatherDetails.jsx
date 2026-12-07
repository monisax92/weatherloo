import AstroCard from './cards/AstroCard';
import ForecastWeek from './cards/ForecastWeek';
import LocationCard from './cards/LocationCard';
import BasicWeatherInfo from './cards/BasicWeatherInfo';
import ConditionCard from './cards/ConditionCard';
import MapView from './MapView';
import useExtendedForecast from '../hooks/useExtendedForecast';

export default function WeatherDetails({
  weatherInfo,
  isMetric,
  isLight,
  favorites,
  onToggleFavorite,
  onSearch,
  onPickPlace,
  isLoading
}) {
  const { location, current, forecast } = weatherInfo;
  const days = forecast.forecastday;
  const extraDays = useExtendedForecast(location.lat, location.lon);

  return (
    <div className='m-3 mt-12 flex flex-wrap gap-4'>
      <LocationCard
        weatherInfo={weatherInfo}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        onSearch={onSearch}
      />
      <ConditionCard current={current} isMetric={isMetric} />
      <BasicWeatherInfo current={current} isMetric={isMetric} />
      <AstroCard astro={days[0].astro} />
      <ForecastWeek
        forecastInfo={days}
        extraDays={extraDays}
        isMetric={isMetric}
      />
      <MapView
        lat={location.lat}
        lon={location.lon}
        city={location.name}
        isLight={isLight}
        isLoading={isLoading}
        onPick={(lat, lon) => onPickPlace(`${lat},${lon}`)}
      />
    </div>
  );
}
