import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCog,
  faArrowLeft,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';

export default function AppLayout({ main, aside }) {
  const [showAside, setShowAside] = useState(false);
  const touchStart = useRef(null);

  const handleTouchStart = (e) => {
    // dragging the map must not open or close the drawer
    if (e.target.closest('.leaflet-container')) {
      touchStart.current = null;
      return;
    }
    const { clientX, clientY } = e.touches[0];
    touchStart.current = { x: clientX, y: clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchStart.current) return;
    const { clientX, clientY } = e.changedTouches[0];
    const dx = clientX - touchStart.current.x;
    const dy = clientY - touchStart.current.y;
    touchStart.current = null;

    // ignore taps, short swipes and mostly vertical (scrolling) gestures
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 2) return;
    setShowAside(dx < 0); // swipe left opens, swipe right closes
  };

  return (
    <div
      className='min-h-screen w-full mx-auto flex flex-col'
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className='flex flex-col lg:flex-row flex-1'>
        <main className='relative flex flex-col p-4 pt-5 min-h-screen w-full lg:w-3/4'>
          <button
            type='button'
            aria-label='Open settings'
            aria-expanded={showAside}
            onClick={() => setShowAside(true)}
            className='lg:hidden absolute top-5 right-7 z-30 p-2 text-gray-700 dark:text-gray-200 flex items-center gap-2'
          >
            <FontAwesomeIcon icon={faCog} className='h-5 w-5' />
            <FontAwesomeIcon icon={faArrowLeft} className='h-5 w-5' />
          </button>
          {main}
        </main>

        {showAside && (
          <div
            aria-hidden='true'
            className='fixed inset-0 bg-black/30 z-40 lg:hidden'
            onClick={() => setShowAside(false)}
          />
        )}

        {/* one aside: a slide-over drawer on mobile, a sidebar from lg up */}
        <aside
          className={`fixed inset-y-0 right-0 z-50 w-3/4 overflow-y-auto shadow-lg
          bg-blue-100 dark:bg-gray-800 custom-bg
          transition-[transform,visibility] duration-300 ease-in-out
          ${showAside ? 'visible transform-none' : 'invisible translate-x-full'}
          lg:visible lg:static lg:z-auto lg:w-1/4 lg:transform-none lg:rounded-lg lg:shadow-none`}
        >
          <div className='flex justify-between items-center p-4 border-b border-gray-300 dark:border-gray-700 lg:hidden'>
            <h2 className='text-lg font-semibold'>Settings</h2>
            <button
              type='button'
              aria-label='Close settings'
              onClick={() => setShowAside(false)}
              className='p-2 text-gray-700 dark:text-gray-200'
            >
              <FontAwesomeIcon icon={faArrowRight} className='h-6 w-6' />
            </button>
          </div>
          <div className='p-4 flex flex-col items-center'>{aside}</div>
        </aside>
      </div>
    </div>
  );
}
