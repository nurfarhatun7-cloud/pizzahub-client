"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import OrderPanel from "@/components/OrderPanel";
import { publicFetch } from "@/lib/public-api";

export default function ItemDetails({ id, user }) {
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    publicFetch(`/api/menu-items/${id}`)
      .then((data) => setItem(data.item))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="mb-3 text-3xl font-bold text-red-600">Item not available</h1>
        <p className="mb-6 text-gray-600">{error}</p>
        <Link href="/menu" className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
          Back to Menu
        </Link>
      </div>
    );
  }

  if (!item) return <Loader text="Loading item..." />;

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
      <div>
        <img
          src={item.images[active]}
          alt={item.itemName}
          className="h-80 w-full rounded-2xl object-cover shadow sm:h-96"
        />
        {item.images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {item.images.map((src, index) => (
              <button
                key={src}
                onClick={() => setActive(index)}
                className={`overflow-hidden rounded-lg border-2 ${index === active ? "border-red-600" : "border-transparent"}`}
              >
                <img src={src} alt={`${item.itemName} ${index + 1}`} className="h-20 w-20 object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-orange-600">{item.category}</p>
        <h1 className="mb-2 text-3xl font-bold">{item.itemName}</h1>
        <p className="mb-4 text-3xl font-bold text-red-600">${item.price}</p>
        <p className="mb-4 text-gray-700">{item.description}</p>
        <p className="mb-6 text-gray-600">📍 {item.location}</p>

        <div className="mb-6 flex items-center gap-3 rounded-xl bg-white p-4 shadow">
          {item.vendor?.image ? (
            <img src={item.vendor.image} alt={item.vendor.name} className="h-12 w-12 rounded-full object-cover" />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 font-bold text-white">
              {item.vendor?.name?.charAt(0).toUpperCase() || "?"}
            </span>
          )}
          <div>
            <p className="text-xs text-gray-500">Sold by</p>
            <p className="flex items-center gap-2 font-semibold">
              {item.vendor?.name || "Unknown"}
              {item.vendor?.isPremium && (
                <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-800">
                  Premium
                </span>
              )}
            </p>
          </div>
        </div>

        <OrderPanel item={item} user={user} />
      </div>
    </div>
  );
}