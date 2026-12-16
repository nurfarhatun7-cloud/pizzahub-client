"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { apiFetch } from "@/lib/api";

const badge = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  inactive: "bg-gray-200 text-gray-700",
};

export default function MyItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmId, setConfirmId] = useState(null);

  async function load() {
    try {
      const data = await apiFetch("/api/menu-items/mine");
      setItems(data.items);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggle(id) {
    try {
      const data = await apiFetch(`/api/menu-items/${id}/availability`, { method: "PATCH" });
      toast.success(data.message);
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function remove(id) {
    try {
      await apiFetch(`/api/menu-items/${id}`, { method: "DELETE" });
      toast.success("Item deleted");
      setConfirmId(null);
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (loading) return <Loader text="Loading your menu items..." />;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-red-600">My Menu Items</h1>
        <Link href="/dashboard/vendor/add-item" className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700">
          Add Item
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-gray-600">You have not added any items yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div key={item._id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow">
              <img src={item.images[0]} alt={item.itemName} className="h-48 w-full object-cover" />
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="font-bold">{item.itemName}</h3>
                  <span className={`rounded-full px-2 py-1 text-xs font-semibold capitalize ${badge[item.status]}`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{item.category} · {item.location}</p>
                <p className="mb-4 mt-1 font-semibold text-red-600">${item.price}</p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {item.status === "approved" && (
                    <Link href={`/menu/${item._id}`} className="rounded-lg border px-3 py-1 text-sm hover:bg-orange-50">
                      View
                    </Link>
                  )}
                  <Link href={`/dashboard/vendor/items/${item._id}/edit`} className="rounded-lg border px-3 py-1 text-sm hover:bg-orange-50">
                    Edit
                  </Link>
                  {["approved", "inactive"].includes(item.status) && (
                    <button onClick={() => toggle(item._id)} className="rounded-lg border px-3 py-1 text-sm hover:bg-orange-50">
                      {item.status === "approved" ? "Turn off" : "Turn on"}
                    </button>
                  )}
                  {confirmId === item._id ? (
                    <>
                      <button onClick={() => remove(item._id)} className="rounded-lg bg-red-600 px-3 py-1 text-sm text-white">
                        Confirm
                      </button>
                      <button onClick={() => setConfirmId(null)} className="rounded-lg border px-3 py-1 text-sm">
                        Cancel
                      </button>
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