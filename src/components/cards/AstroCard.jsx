import sunrise from '../../assets/sunrise.png';
import sunset from '../../assets/sunset.png';
import DisplayCard from '../DisplayCard';

export default function AstroCard({ astro }) {
  return (
    <DisplayCard>
      <div className='flex justify-evenly gap-6'>
        <div className='flex items-center'>
          <div className='h-12 w-12'>
            <img
              src={sunrise}
              alt='Sunrise'
              className='object-contain h-full w-full dark:invert'
            />
          </div>
          <div className='ml-2 text-2xl'>{astro.sunrise}</div>
        </div>
        <div className='flex items-center'>
          <div className='h-12 w-12'>
            <img
              src={sunset}
              alt='Sunset'
              className='object-contain h-full w-full dark:invert'
            />
          </div>
          <div className='ml-2 text-2xl'>{astro.sunset}</div>
        </div>
      </div>
    </DisplayCard>
  );
}
