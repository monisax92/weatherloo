import { useState, useRef, useEffect } from 'react';
import { MagnifyingGlassIcon as SearchIcon } from '@heroicons/react/20/solid';
import { searchLocations } from '../api';

export default function SearchBox({ onSearch, setError }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // hide suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // autocomplete: wait for a pause in typing, cancel outdated requests
  useEffect(() => {
    const query = searchTerm.trim();
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setSuggestions(await searchLocations(query, controller.signal));
      } catch (err) {
        if (err.name !== 'AbortError') setSuggestions([]);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchTerm]);

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    setError(null);
  };

  const selectLocation = (place) => {
    onSearch(`${place.lat},${place.lon}`);
    setSearchTerm('');
    setSuggestions([]);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const query = searchTerm.trim();

    if (!query) {
      setError('Input cannot be empty');
      return;
    }

    try {
      const results = await searchLocations(query);
      if (results.length === 0) {
        setError(`No matching location found for "${query}"`);
        setSuggestions([]);
        return;
      }
      selectLocation(results[0]); // take first match
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className='relative w-full p-1 bg-blue-200/80 dark:bg-gray-700/80 rounded-2xl shadow-lg'
    >
      <form
        onSubmit={handleSearch}
        className='flex items-center backdrop-blur-sm'
      >
        <input
          type='text'
          aria-label='City'
          ref={inputRef}
          value={searchTerm}
          onChange={handleChange}
          placeholder='Type city...'
          className='flex-1 bg-transparent text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 px-4 py-3 pr-16 text-lg focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-700 rounded-2xl'
        />
        <button
          type='submit'
          aria-label='Search'
          className='group absolute right-2 top-1/2 -translate-y-1/2 bg-blue-400 dark:bg-indigo-800 text-white rounded-full p-3 shadow-lg hover:bg-blue-500 dark:hover:bg-indigo-700 transition-colors duration-300'
        >
          <SearchIcon className='h-5 w-5 group-hover:animate-bounce' />
        </button>
      </form>
      {suggestions.length > 0 && (
        <ul className='absolute z-50 left-0 right-0 mt-2 dark:bg-gray-800 rounded-xl shadow-lg max-h-60 overflow-y-auto'>
          {suggestions.map((s) => (
            <li
              key={s.id || `${s.lat}-${s.lon}`}
              onClick={() => selectLocation(s)}
              className='px-4 py-2 cursor-pointer bg-white dark:bg-gray-700 hover:bg-blue-100 dark:hover:bg-blue-800'
            >
              {s.name}, {s.region ? `${s.region}, ` : ''}
              {s.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
