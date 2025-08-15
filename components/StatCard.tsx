"use client";
import React, { ReactNode } from "react";

type StatCardProps = {
  icon: ReactNode;       // Icon to display (e.g., from React Icons)
  label: string;         // The label text (e.g., "Total Users")
  value: string | number; // The main value (e.g., "1,245")
  showReport?: boolean;  // Optional: whether to show "View Report" button
};

export default function StatCard({ icon, label, value, showReport = false }: StatCardProps) {
  return (
    <div className="flex items-center justify-between bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm transition-colors">
      
      {/* Left Section: Icon and Info */}
      <div className="flex items-center gap-4">
        <div className="text-red-500 text-3xl">{icon}</div>
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{label}</p>
          <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{value}</p>
        </div>
      </div>

      {/* Right Section: Optional Button */}
      {showReport && (
        <button className="text-red-500 border border-red-500 text-xs px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-gray-700 transition-colors">
          View Report
        </button>
      )}
    </div>
  );
}
