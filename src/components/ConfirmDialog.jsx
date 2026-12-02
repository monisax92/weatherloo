import { useEffect, useRef } from 'react';

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmText = 'Confirm',
  onConfirm,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className='m-auto w-[90%] max-w-sm rounded-xl p-0 shadow-xl bg-white text-gray-700 dark:bg-gray-800 dark:text-gray-100 backdrop:bg-black/50'
    >
      <div className='p-6'>
        <h2 className='text-lg mb-2'>{title}</h2>
        <p className='mb-6'>{message}</p>
        <div className='flex justify-end gap-3'>
          <button
            type='button'
            onClick={onClose}
            className='px-4 py-2 rounded-lg border border-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          >
            Cancel
          </button>
          <button
            type='button'
            onClick={onConfirm}
            className='px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700'
          >
            {confirmText}
          </button>
        </div>
      </div>
    </dialog>
  );
}
