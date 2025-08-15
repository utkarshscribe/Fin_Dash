"use client";

import { useState } from "react";

import { Menu } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
     
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden p-2 fixed top-4 left-4 bg-gray-800 text-white rounded-md z-50"
      >
        <Menu size={24} />
      </button>

     
    </>
  );
}
