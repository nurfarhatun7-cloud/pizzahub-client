"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function DashboardSidebar({ title, links }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="space-y-1">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`block rounded-lg px-4 py-2 font-medium ${
              active ? "bg-red-600 text-white" : "text-gray-700 hover:bg-orange-100"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b bg-white px-4 py-3 md:hidden">
        <span className="font-bold text-red-600">{title}</span>
        <button onClick={() => setOpen(!open)} aria-label="Toggle sidebar">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && <div className="border-b bg-white p-4 md:hidden">{nav}</div>}

      <aside className="hidden w-64 shrink-0 border-r bg-white p-4 md:block">
        <h2 className="mb-4 px-4 text-lg font-bold text-red-600">{title}</h2>
        {nav}
      </aside>
    </>
  );
}