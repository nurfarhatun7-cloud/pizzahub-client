"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { apiFetch } from "@/lib/api";

const cards = [
  { key: "totalUsers", label: "Total Users" },
  { key: "totalVendors", label: "Vendors" },
  { key: "totalCustomers", label: "Customers" },
  { key: "totalItems", label: "Menu Items" },
  { key: "pendingItems", label: "Pending Items" },
  { key: "totalTransactions", label: "Transactions" },
];

const barColor = {
  pending: "bg-yellow-400",
  approved: "bg-green-500",
  rejected: "bg-red-500",
  inactive: "bg-gray-400",
};

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    apiFetch("/api/admin/stats")
      .then(setStats)
      .catch((error) => {
        toast.error(error.message);
        setFailed(true);
      });
  }, []);

  if (failed) return <p className="text-gray-600">Could not load the dashboard data.</p>;
  if (!stats) return <Loader text="Loading dashboard..." />;

  const max = Math.max(...stats.itemsByStatus.map((row) => row.count), 1);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-600">Admin Overview</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <div key={card.key} className="rounded-2xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="mt-1 text-3xl font-bold">{stats[card.key]}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-bold">Menu items by status</h2>
        {stats.itemsByStatus.length === 0 ? (
          <p className="text-gray-500">No items yet.</p>
        ) : (
          <div className="space-y-3">
            {stats.itemsByStatus.map((row) => (
              <div key={row.status}>
                <div className="mb-1 flex justify-between text-sm capitalize">
                  <span>{row.status}</span>
                  <span>{row.count}</span>
                </div>
                <div className="h-3 rounded-full bg-gray-100">
                  <div
                    className={`h-3 rounded-full ${barColor[row.status] || "bg-gray-400"}`}
                    style={{ width: `${(row.count / max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}