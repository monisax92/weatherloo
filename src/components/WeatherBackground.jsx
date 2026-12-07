import { getBackgroundImage } from '../helpers';

export default function WeatherBackground({ weatherInfo }) {
  const isNight = weatherInfo?.current.is_day === 0;

  return (
    <div
      aria-hidden='true'
      className='fixed inset-0 -z-10 bg-cover bg-center blur-sm scale-105'
      style={{ backgroundImage: `url(${getBackgroundImage(weatherInfo)})` }}
    >
      {/* overlay for readability: light or dark depending on mode */}
      <div className='absolute inset-0 bg-white/40 dark:bg-black/60' />
      {/* extra dusk tint when it's night at the searched place */}
      {isNight && <div className='absolute inset-0 bg-slate-900/50' />}
    </div>
  );
}