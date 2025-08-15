"use client";

import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, Tooltip, ZAxis, CartesianGrid } from "recharts";
import useSWR from "swr";
import LoadingSkeleton from "../LoadingSkeleton";

const fetcher = (url: string) => fetch(url).then(r => r.json());

function TooltipBox({ active, payload }: any) {
  if (!active || !payload || !payload.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow px-3 py-2 text-sm">
      <div className="font-semibold">Client</div>
      <div>X: {p.x}</div>
      <div>Y: {p.y}</div>
      <div>Size: {p.z}</div>
    </div>
  );
}

export default function ClientsBubbleChart({ range }: { range: string }) {
  const { data, isLoading } = useSWR(`/api/clients?range=${range}`, fetcher);

  if (isLoading) return <LoadingSkeleton height={260} />;

  return (
    <div className="card p-4">
      <div className="mb-3 font-semibold">Clients</div>
      <ResponsiveContainer width="100%" height={240}>
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="x" />
          <YAxis dataKey="y" />
          <ZAxis dataKey="z" range={[60, 400]} />
          <Tooltip content={<TooltipBox />} />
          <Scatter data={data || []} fill="#6366F1" fillOpacity={0.8} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
