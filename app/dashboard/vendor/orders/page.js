"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";

export default function VendorOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const data = await apiFetch("/api/orders/vendor");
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

  async function decide(id, status) {
    try {
      await apiFetch(`/api/orders/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success(`Order ${status}`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      load();
    }
  }

  if (loading) return <Loader text="Loading orders..." />;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-600">Customer Orders</h1>

      {orders.length === 0 ? (
        <p className="rounded-2xl bg-white p-10 text-center text-gray-600 shadow">No orders yet.</p>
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
                <p className="text-gray-600">
                  Customer: {order.customer?.name || "Unknown"} ({order.customer?.email || "-"})
                </p>
                <p className="text-gray-600">Delivery date: {order.deliveryDate}</p>
                <p className="text-gray-600">Address: {order.deliveryAddress}</p>
                {order.message && <p className="text-gray-600">Customer message: {order.message}</p>}
                <p className="text-gray-500">Requested on: {new Date(order.createdAt).toLocaleDateString()}</p>

                {order.status === "pending" && (
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => decide(order._id, "accepted")} className="rounded-lg bg-green-600 px-4 py-1 text-white hover:bg-green-700">
                      Accept
                    </button>
                    <button onClick={() => decide(order._id, "rejected")} className="rounded-lg bg-red-600 px-4 py-1 text-white hover:bg-red-700">
                      Reject
                    </button>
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
