
export default function LoadingSkeleton({ height = 240 }: { height?: number }) {
  return (
    <div
      className="bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"
      style={{ height }}
    />
  );
}
