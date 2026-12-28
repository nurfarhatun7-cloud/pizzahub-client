"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { apiFetch } from "@/lib/api";

const cards = [
  { key: "totalItems", label: "Total Menu Items" },
  { key: "activeItems", label: "Active Menu Items" },
  { key: "pendingOrders", label: "Pending Orders" },
  { key: "acceptedOrders", label: "Accepted Orders" },
];

export default function VendorOverview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    apiFetch("/api/orders/stats/vendor")
      .then(setStats)
      .catch((error) => toast.error(error.message));
  }, []);

  if (!stats) return <Loader text="Loading dashboard..." />;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-600">Vendor Overview</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <div key={card.key} className="rounded-2xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="mt-1 text-3xl font-bold">{stats[card.key]}</p>
          </div>
        ))}

        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-gray-500">Current Plan</p>
          <p className="mt-1 text-3xl font-bold capitalize">{stats.plan}</p>
          {stats.plan === "free" && (
            <Link href="/dashboard/vendor/subscription" className="mt-2 inline-block text-sm font-semibold text-red-600">
              Upgrade to Premium
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}