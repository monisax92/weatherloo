export default function DisplayCard({ children }) {
  return (
    <div className='flex gap-4 rounded-2xl border border-white/30 bg-blue-100/50 p-6 shadow-lg dark:border-white/10 dark:bg-gray-800/50'>
      {children}
    </div>
  );
}
