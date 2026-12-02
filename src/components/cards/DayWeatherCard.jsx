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
        <img src={day.icon} alt={day.text} />
        <p>
          {format(day.maxC)} / {format(day.minC)}
        </p>
        <p>{day.text}</p>
      </div>
    </DisplayCard>
  );
}
