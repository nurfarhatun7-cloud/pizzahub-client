"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { apiFetch } from "@/lib/api";

const STATUSES = ["pending", "approved", "rejected", "inactive"];

const badge = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  inactive: "bg-gray-200 text-gray-700",
};

export default function AdminItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [confirmId, setConfirmId] = useState(null);

  async function load(search, state) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("q", search);
      if (state) params.set("status", state);
      const data = await apiFetch(`/api/admin/items?${params.toString()}`);
      setItems(data.items);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load("", "");
  }, []);

  async function changeStatus(id, newStatus) {
    try {
      await apiFetch(`/api/admin/items/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: newStatus }),
      });
      toast.success(`Item marked as ${newStatus}`);
      load(q, status);
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function remove(id) {
    try {
      await apiFetch(`/api/menu-items/${id}`, { method: "DELETE" });
      toast.success("Item deleted");
      setConfirmId(null);
      load(q, status);
    } catch (error) {
      toast.error(error.message);
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    load(q, status);
  }

  function handleFilter(e) {
    setStatus(e.target.value);
    load(q, e.target.value);
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-600">Manage Menu Items</h1>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by item name"
            className="w-full rounded-lg border bg-white p-3"
          />
          <button className="rounded-lg bg-red-600 px-5 font-semibold text-white hover:bg-red-700">Search</button>
        </form>
        <select value={status} onChange={handleFilter} className="rounded-lg border bg-white p-3">
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s} className="capitalize">{s}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader text="Loading items..." />
      ) : items.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-gray-600">No items found.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item._id} className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow sm:flex-row">
              <img src={item.images[0]} alt={item.itemName} className="h-28 w-full rounded-xl object-cover sm:w-36" />

              <div className="flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <h3 className="font-bold">{item.itemName}</h3>
                  <span className={`rounded-full px-2 py-1 text-xs font-semibold capitalize ${badge[item.status]}`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{item.category} · {item.location} · ${item.price}</p>
                <p className="text-sm text-gray-500">
                  Vendor: {item.vendor?.name || "Unknown"} ({item.vendor?.email || "-"})
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {item.status === "pending" ? (
                    <>
                      <button onClick={() => changeStatus(item._id, "approved")} className="rounded-lg bg-green-600 px-3 py-1 text-sm text-white hover:bg-green-700">
                        Approve
                      </button>
                      <button onClick={() => changeStatus(item._id, "rejected")} className="rounded-lg bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700">
                        Reject
                      </button>
                    </>
                  ) : (
                    <select
                      value={item.status}
                      onChange={(e) => changeStatus(item._id, e.target.value)}
                      className="rounded-lg border px-2 py-1 text-sm capitalize"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  )}

                  {confirmId === item._id ? (
                    <>
                      <button onClick={() => remove(item._id)} className="rounded-lg bg-red-600 px-3 py-1 text-sm text-white">Confirm delete</button>
                      <button onClick={() => setConfirmId(null)} className="rounded-lg border px-3 py-1 text-sm">Cancel</button>
                    </>
                  ) : (
                    <button onClick={() => setConfirmId(item._id)} className="rounded-lg border border-red-300 px-3 py-1 text-sm text-red-600 hover:bg-red-50">
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}