import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

export default function CityList({
  title,
  emptyText,
  cities,
  onSelect,
  onRemove,
}) {
  return (
    <section className='flex flex-col items-center justify-center'>
      <h2 className='uppercase'>{title}</h2>
      {cities.length === 0 ? (
        <p className='mt-4'>{emptyText}</p>
      ) : (
        <ul className='flex flex-wrap gap-4 mt-4'>
          {cities.map((city) => (
            <li
              key={city.id}
              className='flex items-stretch rounded-lg shadow-md bg-blue-50 dark:bg-gray-900 hover:bg-blue-300 dark:hover:bg-gray-700 transition-colors duration-300'
            >
              <button
                type='button'
                onClick={() => onSelect(city)}
                className='py-6 pl-6 pr-3 font-medium text-left cursor-pointer'
              >
                {city.city} ({city.country})
              </button>
              <button
                type='button'
                aria-label={`Remove ${city.city}`}
                onClick={() => onRemove(city.id)}
                className='px-4 text-gray-500 hover:text-red-500 transition-colors'
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
