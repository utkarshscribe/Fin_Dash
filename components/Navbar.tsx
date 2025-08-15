"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    alert(`Searching for: ${searchQuery}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden btn bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
            aria-label="Toggle menu"
          >
            ☰
          </button>

          {/* Logo */}
          <Link href="/" className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
            FinDash
          </Link>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="hidden sm:flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg px-2 py-1 w-48 sm:w-72 md:w-80"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="bg-transparent outline-none w-full px-2 text-sm text-gray-700 dark:text-gray-200"
          />
          <button type="submit" className="text-gray-500 hover:text-indigo-500">
            🔍
          </button>
        </form>

        {/* Desktop Nav + Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          <nav className="flex gap-6 text-sm">
            {[
              "CRM",
              "Utilities",
              "Insurance",
              "Assets",
              "Mutual",
              "Research",
              "Transact Online",
              "Goal GPS",
              "Financial Planning",
              "Wealth Report",
              "Other",
            ].map((i) => (
              <Link key={i} href="#" className="hover:text-indigo-500 transition">
                {i}
              </Link>
            ))}
          </nav>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="btn bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {theme === "dark" ? "🌙" : "☀️"}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-4 py-4 space-y-4">
          {/* Search Bar for Mobile */}
          <form
            onSubmit={handleSearch}
            className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg px-2 py-1"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="bg-transparent outline-none w-full px-2 text-sm text-gray-700 dark:text-gray-200"
            />
            <button type="submit" className="text-gray-500 hover:text-indigo-500">
              🔍
            </button>
          </form>

          {/* Nav Links */}
          <nav className="flex flex-col gap-3 text-sm">
            {[
              "CRM",
              "Utilities",
              "Insurance",
              "Assets",
              "Mutual",
              "Research",
              "Transact Online",
              "Goal GPS",
              "Financial Planning",
              "Wealth Report",
              "Other",
            ].map((i) => (
              <Link key={i} href="#" className="hover:text-indigo-500 transition">
                {i}
              </Link>
            ))}
          </nav>

          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-full btn bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 mt-4"
            >
              {theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </button>
          )}
        </div>
      )}
    </header>
  );
}
