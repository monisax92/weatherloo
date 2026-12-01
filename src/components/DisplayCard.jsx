export default function DisplayCard({
  children,
  imgUrl = '',
  isNight = false,
}) {
  const hasImage = Boolean(imgUrl);
  const nightOverlay =
    'linear-gradient(rgba(15, 23, 42, 0.55), rgba(15, 23, 42, 0.55))';

  return (
    <div
      className={`bg-blue-100/80 dark:bg-gray-800/80 p-6 rounded-lg flex gap-4 shadow-md ${
        hasImage
          ? 'relative isolate before:absolute before:inset-0 before:-z-10 before:rounded-lg before:bg-white/50 dark:before:bg-black/50'
          : ''
      }`}
      style={
        hasImage
          ? {
              backgroundImage: isNight
                ? `${nightOverlay}, url(${imgUrl})`
                : `url(${imgUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}
