import { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faGripVertical } from '@fortawesome/free-solid-svg-icons';
import ConfirmDialog from './ConfirmDialog';

const rowClass =
  'flex items-stretch rounded-lg shadow-md bg-blue-50 dark:bg-gray-900 hover:bg-blue-300 dark:hover:bg-gray-700 transition-colors duration-300';

function CityRow({ city, onSelect, onRemove, hasHandle }) {
  return (
    <>
      <button
        type='button'
        onClick={() => onSelect(city)}
        className={`flex-1 py-6 pr-3 font-medium text-left cursor-pointer ${
          hasHandle ? 'pl-2' : 'pl-6'
        }`}
      >
        <div>
          {city.city} ({city.country})
        </div>
        {city.region && <div className='text-sm font-normal'>{city.region}</div>}
      </button>
      <button
        type='button'
        aria-label={`Remove ${city.city}`}
        onClick={() => onRemove(city.id)}
        className='px-4 text-gray-500 hover:text-red-500 transition-colors'
      >
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </>
  );
}

export default function CityList({
  title,
  emptyText,
  cities,
  onSelect,
  onRemove,
  onClear,
  onReorder, // optional, if provided the list will be draggable
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleDragEnd = ({ source, destination }) => {
    if (!destination || destination.index === source.index) return;
    onReorder(source.index, destination.index);
  };

  return (
    <section className='flex flex-col items-center justify-center'>
      <div className='flex items-center gap-3'>
        <h2 className='uppercase font-bold'>{title}</h2>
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
      ) : onReorder ? (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId='cities'>
            {(drop) => (
              <ul
                ref={drop.innerRef}
                {...drop.droppableProps}
                className='flex flex-col gap-4 mt-4 w-full'
              >
                {cities.map((city, index) => (
                  <Draggable key={city.id} draggableId={city.id} index={index}>
                    {(drag, snapshot) => (
                      <li
                        ref={drag.innerRef}
                        {...drag.draggableProps}
                        className={`${rowClass} w-full ${
                          snapshot.isDragging
                            ? 'shadow-xl ring-2 ring-blue-400'
                            : ''
                        }`}
                      >
                        <span
                          {...drag.dragHandleProps}
                          aria-label={`Reorder ${city.city}`}
                          className='flex items-center pl-4 pr-2 cursor-grab text-gray-500'
                        >
                          <FontAwesomeIcon icon={faGripVertical} />
                        </span>
                        <CityRow
                          city={city}
                          onSelect={onSelect}
                          onRemove={onRemove}
                          hasHandle
                        />
                      </li>
                    )}
                  </Draggable>
                ))}
                {drop.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      ) : (
        <ul className='flex flex-col gap-4 mt-4 w-full'>
          {cities.map((city) => (
            <li key={city.id} className={`${rowClass} w-full`}>
              <CityRow city={city} onSelect={onSelect} onRemove={onRemove} />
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
