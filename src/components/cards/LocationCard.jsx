import DisplayCard from '../DisplayCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowsRotate,
  faHeart as faSolidHeart,
} from '@fortawesome/free-solid-svg-icons';
import { faHeart as faRegularHeart } from '@fortawesome/free-regular-svg-icons';
import { getBackgroundImage, toSavedCity } from '../../helpers';

export default function LocationCard({
  weatherInfo,
  favorites,
  onToggleFavorite,
  onSearch,
}) {
  const { location } = weatherInfo;
  const city = toSavedCity(location);
  const isFavorite = favorites.some((c) => c.id === city.id);

  return (
    <DisplayCard
      imgUrl={getBackgroundImage(weatherInfo)}
      isNight={weatherInfo.current.is_day === 0}
    >
      <div className='flex items-center gap-4 justify-center'>
        <div className='flex flex-col items-center m-3 gap-4'>
          <h2 className='text-2xl md:text-4xl'>
            {location.name} ({location.country})
          </h2>
          {location.region && <p className='text-sm'>{location.region}</p>}
          <p>{location.localtime}</p>
        </div>
        <div className='flex gap-4'>
          <button
            type='button'
            aria-label='Refresh weather'
            onClick={() => onSearch(location)}
          >
            <FontAwesomeIcon
              icon={faArrowsRotate}
              className='text-2xl hover:animate-spin'
            />
          </button>
          <button
            type='button'
            aria-label={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(city)}
          >
            <FontAwesomeIcon
              icon={isFavorite ? faSolidHeart : faRegularHeart}
              className='text-2xl hover:animate-pulse'
            />
          </button>
        </div>
      </div>
    </DisplayCard>
  );
}
