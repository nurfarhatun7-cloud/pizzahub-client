"use client";

import { toast } from "sonner";

export default function OrderPanel({ item, user }) {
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
      <p className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
        You cannot order your own item.
      </p>
    );
  }

  return (
    <button
      onClick={() => toast.info("The order form is added in the next step")}
      className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700"
    >
      Order Now
    </button>
  );
}