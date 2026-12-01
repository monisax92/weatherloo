import DisplayCard from '../DisplayCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { valueInProperUnit } from '../../helpers';
import { unitConfigs } from '../../unitConfig';

export default function BasicWeatherInfo({ current, isMetric }) {
  const wind = valueInProperUnit(current, isMetric)('wind', unitConfigs.speed);

  return (
    <DisplayCard>
      <div className='flex flex-col gap-2'>
        <div>
          <span>
            Wind: <span className='text-3xl'> {wind.value}</span> {wind.unit}
            <FontAwesomeIcon
              icon={faArrowUp}
              className='text-2xl ml-4'
              style={{ transform: `rotate(${current.wind_degree}deg)` }}
            />
          </span>
        </div>

        <div>
          <span>
            Humidity: <span className='text-3xl'>{current.humidity}</span> %
          </span>
        </div>

        <div>
          <span>
            UV index: <span className='text-3xl'>{current.uv}</span>{' '}
          </span>
        </div>
      </div>
    </DisplayCard>
  );
}
