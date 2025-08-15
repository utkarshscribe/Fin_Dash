"use client";

import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import useSWR from "swr";
import LoadingSkeleton from "../LoadingSkeleton";

const fetcher = (url: string) => fetch(url).then(r => r.json());

function TooltipBox({ active, payload, label }: any) {
  if (!active || !payload) return null;
  const amt = payload.find((p:any)=>p.dataKey==="amount")?.value;
  const gr = payload.find((p:any)=>p.dataKey==="growth")?.value;
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow px-3 py-2 text-sm">
      <div className="font-semibold">Week {label}</div>
      <div>Amount: ₹ {amt}</div>
      <div>Growth: {gr}%</div>
    </div>
  );
}

export default function SipBusinessChart({ range }: { range: string }) {
  const { data, isLoading } = useSWR(`/api/sip-business?range=${range}`, fetcher);

  if (isLoading) return <LoadingSkeleton height={260} />;

  return (
    <div className="card p-4">
      <div className="mb-3 font-semibold">SIP Business</div>
      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={data || []}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip content={<TooltipBox />} />
          <Legend />
          <Bar dataKey="amount" name="Amount" fill="#10B981" radius={[8, 8, 0, 0]} />
          <Line type="monotone" dataKey="growth" name="Growth %" stroke="#F59E0B" strokeWidth={2} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
