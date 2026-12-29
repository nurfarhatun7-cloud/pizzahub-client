"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/constants";
import { publicFetch } from "@/lib/public-api";

const icons = {
  "Classic Pizzas": "🍕",
  "Vegetarian Pizzas": "🥗",
  "Meat Lovers": "🥩",
  "Specialty Pizzas": "👨‍🍳",
  "Sides & Appetizers": "🍟",
  "Beverages & Desserts": "🥤",
};

export default function Categories() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    publicFetch("/api/featured/categories")
      .then((data) => setCounts(data.counts))
      .catch(() => {});
  }, []);

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-2 text-center text-3xl font-bold text-red-600">Explore by Category</h2>
        <p className="mb-10 text-center text-gray-600">Pick what you are craving and see what is on the menu.</p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
            >
              <Link
                href={`/menu?category=${encodeURIComponent(category)}`}
                className="flex items-center gap-4 rounded-2xl border bg-orange-50 p-5 transition hover:border-red-300 hover:shadow"
              >
                <span className="text-4xl">{icons[category]}</span>
                <div>
                  <h3 className="font-bold">{category}</h3>
                  <p className="text-sm text-gray-500">{counts[category] || 0} items</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}