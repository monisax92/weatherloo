export default function DisplayCard({ children }) {
  return (
    <div className='bg-blue-100/80 dark:bg-gray-800/80 p-6 rounded-lg flex gap-4 shadow-md'>
      {children}
    </div>
  );
}
