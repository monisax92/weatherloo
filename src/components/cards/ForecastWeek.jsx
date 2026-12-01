import DayWeatherCard from './DayWeatherCard';

export default function ForecastWeek({ forecastInfo, isMetric }) {
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-4 w-full'>
      {forecastInfo.slice(1).map((forecastDay) => (
        <DayWeatherCard
          key={forecastDay.date_epoch}
          forecastDay={forecastDay}
          isMetric={isMetric}
        />
      ))}
    </div>
  );
}
