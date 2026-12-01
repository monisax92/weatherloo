import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons';

export default function ErrorBox({ message }) {
  return (
    <div
      role='alert'
      className='
        mt-6 mx-auto w-full max-w-md
        flex items-center gap-3
        p-4 rounded-xl shadow-md
        bg-red-50 text-red-800 
        dark:bg-red-900/30 dark:text-red-200
        border border-red-200 dark:border-red-700
        transition-colors duration-300
      '
    >
      <FontAwesomeIcon
        icon={faCircleExclamation}
        className='text-red-500 dark:text-red-400 text-xl shrink-0'
      />
      <p className='text-base font-medium min-w-0 break-words'>{message}</p>
    </div>
  );
}
