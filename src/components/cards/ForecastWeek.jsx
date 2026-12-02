import DayWeatherCard from './DayWeatherCard';

export default function ForecastWeek({ forecastInfo, extraDays, isMetric }) {
  // WeatherAPI's days, in the same shape as the Open-Meteo ones
  const apiDays = forecastInfo.map(({ date, day }) => ({
    date,
    text: day.condition.text,
    icon: day.condition.icon,
    maxC: day.maxtemp_c,
    minC: day.mintemp_c,
  }));

  // Open-Meteo only fills in days WeatherAPI can't provide
  const lastApiDate = apiDays.at(-1).date;
  const days = [
    ...apiDays,
    ...extraDays.filter((d) => d.date > lastApiDate),
  ].slice(1); // skip today

  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-4 w-full'>
      {days.map((day) => (
        <DayWeatherCard key={day.date} day={day} isMetric={isMetric} />
      ))}
    </div>
  );
}
