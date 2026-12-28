"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";

export default function CustomerOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmId, setConfirmId] = useState(null);

  async function load() {
    try {
      const data = await apiFetch("/api/orders/mine");
      setOrders(data.orders);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function cancel(id) {
    try {
      await apiFetch(`/api/orders/${id}/cancel`, { method: "PATCH" });
      toast.success("Order cancelled");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setConfirmId(null);
      load();
    }
  }

  if (loading) return <Loader text="Loading your orders..." />;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-600">My Orders</h1>

      {orders.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center shadow">
          <p className="mb-4 text-gray-600">You have not placed any orders yet.</p>
          <Link href="/menu" className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
            Browse Menu
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow sm:flex-row">
              {order.item?.images?.[0] ? (
                <img src={order.item.images[0]} alt={order.item.itemName} className="h-28 w-full rounded-xl object-cover sm:w-36" />
              ) : (
                <div className="flex h-28 w-full items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-500 sm:w-36">
                  Item removed
                </div>
              )}

              <div className="flex-1 text-sm">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold">{order.item?.itemName || "Item no longer available"}</h3>
                  <StatusBadge status={order.status} />
                </div>
                <p className="text-gray-600">Restaurant: {order.vendor?.name || "Unknown"}</p>
                <p className="text-gray-600">Delivery date: {order.deliveryDate}</p>
                <p className="text-gray-600">Address: {order.deliveryAddress}</p>
                {order.message && <p className="text-gray-600">Note: {order.message}</p>}
                <p className="text-gray-500">Requested on: {new Date(order.createdAt).toLocaleDateString()}</p>

                {order.status === "pending" && (
                  <div className="mt-3 flex gap-2">
                    {confirmId === order._id ? (
                      <>
                        <button onClick={() => cancel(order._id)} className="rounded-lg bg-red-600 px-3 py-1 text-white">
                          Confirm cancel
                        </button>
                        <button onClick={() => setConfirmId(null)} className="rounded-lg border px-3 py-1">
                          Keep order
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setConfirmId(order._id)}
                        className="rounded-lg border border-red-300 px-3 py-1 text-red-600 hover:bg-red-50"
                      >
                        Cancel order
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}