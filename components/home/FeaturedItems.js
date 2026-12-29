"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ItemCard from "@/components/ItemCard";
import Loader from "@/components/Loader";
import { publicFetch } from "@/lib/public-api";

export default function FeaturedItems() {
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    publicFetch("/api/featured")
      .then((data) => setItems(data.items))
      .catch(() => setFailed(true));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <h2 className="mb-2 text-center text-3xl font-bold text-red-600">Featured Menu Items</h2>
      <p className="mb-10 text-center text-gray-600">Fresh picks from our restaurants, Premium partners first.</p>

      {failed ? (
        <p className="rounded-2xl bg-white p-8 text-center text-gray-600 shadow">
          We could not load the menu right now. Please try again soon.
        </p>
      ) : !items ? (
        <Loader text="Loading featured items..." />
      ) : items.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-gray-600 shadow">
          No menu items are published yet. Check back soon!
        </p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <motion.div
                key={item._id}
                className="h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
              >
                <ItemCard item={item} />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/menu"
              className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
            >
              View Full Menu
            </Link>
          </div>
        </>
      )}
    </section>
  );
}