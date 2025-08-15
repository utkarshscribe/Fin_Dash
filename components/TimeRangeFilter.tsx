"use client";
import React from "react";
import { useSearchParams, useRouter } from "next/navigation";

const ranges = ["3", "7", "10", "30"];

export default function TimeRangeFilter() {
  const params = useSearchParams();
  const router = useRouter();

    const activeRange = params.get("range") || "7";

  
  function handleRangeChange(range: string) {
    const query = new URLSearchParams(params.toString());
    query.set("range", range);
    router.push(`/?${query.toString()}`);
  }

  return (
    <div className="flex gap-2">
      {ranges.map((range) => (
        <button
          key={range}
          onClick={() => handleRangeChange(range)}
          className={`px-3 py-1 rounded text-sm font-medium transition ${
            activeRange === range
              ? "bg-blue-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          }`}
        >
          {range}d
        </button>
      ))}
    </div>
  );
}
