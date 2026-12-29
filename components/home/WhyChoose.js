"use client";

import { motion } from "framer-motion";

const reasons = [
  { icon: "🏪", title: "Local Favorites", text: "Order from pizza shops in your own area and support nearby kitchens." },
  { icon: "⚡", title: "Simple Ordering", text: "Pick a date, add your address, and place an order in under a minute." },
  { icon: "✅", title: "Reviewed Menus", text: "Every menu item is checked and approved by our team before it goes live." },
  { icon: "⭐", title: "Premium Restaurants", text: "Top restaurants get a Premium badge and featured spots on our home page." },
];

export default function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <h2 className="mb-2 text-center text-3xl font-bold text-red-600">Why Choose PizzaHub?</h2>
      <p className="mb-10 text-center text-gray-600">Everything you need for a great pizza night.</p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.title}
            className="rounded-2xl bg-white p-6 text-center shadow"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <div className="mb-3 text-4xl">{reason.icon}</div>
            <h3 className="mb-2 font-bold">{reason.title}</h3>
            <p className="text-sm text-gray-600">{reason.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}