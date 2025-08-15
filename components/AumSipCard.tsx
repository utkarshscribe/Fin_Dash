type Props = {
  title: string;
  value: string;
  mom: number;
};

export default function AumSipCard({ title, value, mom }: Props) {
  const positive = mom >= 0;
  return (
    <div className="card p-6 flex flex-col gap-4">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-3xl font-semibold">{value}</div>
      <div className="flex items-center justify-between">
        <span
          className={`text-sm font-medium ${
            positive ? "text-green-500" : "text-red-500"
          }`}
        >
          {positive ? `▲ ${mom}%` : `▼ ${Math.abs(mom)}%`}
        </span>
      </div>
    </div>
  );
}
