"use client";
import AumSipCard from "../components/AumSipCard";
import StatCard from "../components/StatCard";
import TimeRangeFilter from "../components/TimeRangeFilter";
import ClientsBubbleChart from "../components/charts/ClientsBubbleChart";
import SipBusinessChart from "../components/charts/SipBusinessChart";
import MonthlyMISChart from "../components/charts/MonthlyMISChart";
import { FaBan, FaChartLine, FaShoppingCart, FaTimesCircle, FaWallet } from "react-icons/fa";

async function getOverview(range: string) {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/overview?range=${range}`, { cache: "no-store" });
  return res.json();
}

export default async function Page({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  const params = await searchParams;
  const range = params.range ?? "7";
  const overview = await getOverview(range);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Financial Dashboard</h1>
        <TimeRangeFilter />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <AumSipCard title="AUM" value={`₹ ${Intl.NumberFormat('en-IN').format(overview.aum.value)}`} mom={overview.aum.mom} />
        <AumSipCard title="SIP" value={`₹ ${Intl.NumberFormat('en-IN').format(overview.sip.value)}`} mom={overview.sip.mom} />
      </div>

      <div className="grid md:grid-cols-5 gap-4">
        <StatCard label="Purchases" value={overview.stats.purchases} icon={<FaShoppingCart/>} />
        <StatCard label="Redemptions" value={overview.stats.redemptions} icon={<FaWallet/>} />
        <StatCard label="Rejected Transactions" value={overview.stats.rejectedTxns} icon={<FaTimesCircle />} />
        <StatCard label="SIP Rejections" value={overview.stats.sipRejections} icon={<FaBan />} />
        <StatCard label="New SIP" value={overview.stats.newSip} icon={<FaChartLine />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1"><ClientsBubbleChart range={range} /></div>
        <div className="lg:col-span-2"><SipBusinessChart range={range} /></div>
      </div>

      <div className="grid">
        <MonthlyMISChart range={range} />
      </div>
    </div>
  );
}
