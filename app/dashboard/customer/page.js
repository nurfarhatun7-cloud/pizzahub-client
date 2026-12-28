"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { apiFetch } from "@/lib/api";

const cards = [
  { key: "total", label: "Total Orders" },
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
];

export default function CustomerOverview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    apiFetch("/api/orders/stats/customer")
      .then(setStats)
      .catch((error) => toast.error(error.message));
  }, []);

  if (!stats) return <Loader text="Loading dashboard..." />;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-600">Customer Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.key} className="rounded-2xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="mt-1 text-3xl font-bold">{stats[card.key]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}