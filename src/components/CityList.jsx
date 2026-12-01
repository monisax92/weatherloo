import {useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import ConfirmDialog from './ConfirmDialog';

export default function CityList({
  title,
  emptyText,
  cities,
  onSelect,
  onRemove,
  onClear
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <section className='flex flex-col items-center justify-center'>
      <div className='flex items-center gap-3'>
        <h2 className='uppercase'>{title}</h2>
        {onClear && cities.length > 0 && (
          <button
            type='button'
            onClick={() => setConfirmOpen(true)}
            className='text-sm underline text-gray-500 hover:text-red-500'
          >
            Clear all
          </button>
        )}
      </div>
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

      {onClear && (
        <ConfirmDialog
          open={confirmOpen}
          title={`Clear ${title.toLowerCase()}?`}
          message='This removes every city from the list and cannot be undone.'
          confirmText='Clear all'
          onConfirm={() => {
            onClear();
            setConfirmOpen(false);
          }}
          onClose={() => setConfirmOpen(false)}
        />
      )}
    </section>
  );
}
