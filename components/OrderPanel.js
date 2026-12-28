"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";

function todayLocal() {
  return new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export default function OrderPanel({ item, user }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  if (user.role === "vendor") {
    return (
      <p className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
        Vendor accounts cannot place orders. Use a customer account to order.
      </p>
    );
  }

  if (user.role === "admin") {
    return (
      <p className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
        Admin accounts cannot place customer orders.
      </p>
    );
  }

  if (item.vendorId === user.id) {
    return (
      <p className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">You cannot order your own item.</p>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);

    setLoading(true);
    try {
      await apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          itemId: item._id,
          deliveryDate: form.get("deliveryDate"),
          deliveryAddress: form.get("deliveryAddress"),
          message: form.get("message"),
        }),
      });
      toast.success("Order placed! The restaurant will review it soon.");
      router.push("/dashboard/customer/orders");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700"
      >
        Order Now
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl bg-white p-5 shadow">
      <h3 className="text-lg font-bold">Place your order</h3>

      <div>
        <label className="mb-1 block text-sm font-medium">Delivery date</label>
        <input name="deliveryDate" type="date" min={todayLocal()} required className="w-full rounded-lg border p-3" />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Delivery address</label>
        <input name="deliveryAddress" required placeholder="House, road, area, city" className="w-full rounded-lg border p-3" />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Special instructions (optional)</label>
        <textarea name="message" rows={3} maxLength={500} className="w-full rounded-lg border p-3" />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {loading ? "Placing order..." : "Place Order"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="rounded-lg border px-5">
          Cancel
        </button>
      </div>
    </form>
  );
}