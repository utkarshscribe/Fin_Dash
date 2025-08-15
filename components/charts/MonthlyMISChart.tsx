"use client";

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import useSWR from "swr";
import LoadingSkeleton from "../LoadingSkeleton";

const fetcher = (url: string) => fetch(url).then(r => r.json());

function TooltipBox({ active, payload, label }: any) {
  if (!active || !payload) return null;
  const p = Object.fromEntries((payload as any[]).map(p=>[p.dataKey, p.value]));
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow px-3 py-2 text-sm">
      <div className="font-semibold">Month {label}</div>
      <div>Purchases: {p.purchases}</div>
      <div>Redemptions: {p.redemptions}</div>
      <div>New SIP: {p.newSIP}</div>
    </div>
  );
}

export default function MonthlyMISChart({ range }: { range: string }) {
  const { data, isLoading } = useSWR(`/api/mis?range=${range}`, fetcher);

  if (isLoading) return <LoadingSkeleton height={300} />;

  return (
    <div className="card p-4">
      <div className="mb-3 font-semibold">Monthly MIS</div>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data || []}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip content={<TooltipBox />} />
          <Legend />
          <Line type="monotone" dataKey="purchases" name="Purchases" stroke="#6366F1" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="redemptions" name="Redemptions" stroke="#EF4444" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="newSIP" name="New SIP" stroke="#22C55E" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
