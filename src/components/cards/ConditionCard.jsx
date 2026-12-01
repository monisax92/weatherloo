import DisplayCard from '../DisplayCard';
import { valueInProperUnit } from '../../helpers';
import { unitConfigs } from '../../unitConfig';

export default function ConditionCard({ current, isMetric }) {
  const getValue = valueInProperUnit(current, isMetric);
  const temp = getValue('temp', unitConfigs.temp);
  const feelslike = getValue('feelslike', unitConfigs.temp);

  return (
    <DisplayCard>
      <div className='flex flex-col items-center'>
        <div className='flex items-center gap-3'>
          <img src={current.condition.icon} alt='' />
          <span className='text-3xl'>
            {temp.value}
            {temp.unit}
          </span>
          <span>
            (feels like {feelslike.value}
            {feelslike.unit})
          </span>
        </div>
        <div className='mb-3'>
          <p>{current.condition.text}</p>
        </div>
      </div>
    </DisplayCard>
  );
}
