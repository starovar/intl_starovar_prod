export default function SwipeIndicator({
  color = '#888',
  height = '2.5rem',
  width = '3px',
  position = 'left-1',
}: {
  color?: string;
  height?: string;
  width?: string;
  position?: string;
}) {
  return (
    <div className={`absolute top-0 ${position} h-full w-4 z-[51] flex items-center justify-center`}>
      <div
        className="rounded-full opacity-80"
        style={{ backgroundColor: color, height, width }}
      />
    </div>
  );
}
