import DisplayCard from '../DisplayCard';
import { valueInProperUnit } from '../../helpers';
import { unitConfigs } from '../../unitConfig';

export default function DayWeatherCard({ forecastDay, isMetric }) {
  const { date, day } = forecastDay;
  const temp = valueInProperUnit(day, isMetric)('avgtemp', unitConfigs.temp);
  const label = new Date(date).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

  return (
    <DisplayCard>
      <div className='flex flex-col items-center'>
        <p className='font-medium'>{label}</p>
        <div className='flex items-center'>
          <img src={day.condition.icon} alt={day.condition.text} />
          <span>
            {temp.value}
            {temp.unit}
          </span>
        </div>
      </div>
    </DisplayCard>
  );
}
