export default function ToggleSwitch({
  optionLeft = 'Option A',
  optionRight = 'Option B',
  value = true, // true = left selected, false = right selected
  onToggle,
}) {
  const labelClass = (active) =>
    `text-sm font-semibold transition-colors duration-200 ${
      active ? 'text-blue-500' : 'text-gray-500 dark:text-gray-50'
    }`;

  return (
    <button
      type='button'
      role='switch'
      aria-checked={!value}
      onClick={() => onToggle(!value)}
      className='group cursor-pointer flex items-center justify-center space-x-2 p-2 mb-2 mr-2 border border-gray-400 dark:border-gray-500 rounded-lg'
    >
      <span className={labelClass(value)}>{optionLeft}</span>
      <span className='relative w-12 h-6 rounded-full shadow-lg transition-colors duration-300 bg-blue-300 dark:bg-blue-900 group-hover:bg-blue-400 dark:group-hover:bg-blue-700'>
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 ${
            value ? 'translate-x-0' : 'translate-x-6'
          }`}
        />
      </span>
      <span className={labelClass(!value)}>{optionRight}</span>
    </button>
  );
}
