import DisplayCard from '../DisplayCard';

const toFahrenheit = (c) => (c * 9) / 5 + 32;

export default function DayWeatherCard({ day, isMetric }) {
  const format = (c) =>
    isMetric ? `${Math.round(c)}°C` : `${Math.round(toFahrenheit(c))}°F`;

  const label = new Date(day.date).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

  return (
    <DisplayCard>
      <div className='flex flex-col items-center mx-auto'>
        <p className='font-bold'>{label}</p>
        <span className='group relative inline-flex' tabIndex={0}>
          <img src={day.icon} alt={day.text} />
          <span
            aria-hidden='true'
            className='pointer-events-none absolute top-full left-1/2 z-20 mb-1 w-max max-w-40 -translate-x-1/2 rounded-md bg-gray-700/90 dark:bg-blue-200/90 px-2 py-1 text-center text-md text-white dark:text-gray-700 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus:opacity-100'
          >
            {day.text}
          </span>
        </span>
        <p>
          {format(day.maxC)} / {format(day.minC)}
        </p>
      </div>
    </DisplayCard>
  );
}
