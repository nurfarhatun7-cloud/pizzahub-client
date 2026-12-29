"use client";

import Link from "next/link";
import { motion } from "framer-motion";

function PizzaIllustration() {
  const pepperoni = [[70, 70], [125, 65], [95, 105], [140, 115], [65, 130], [105, 145], [150, 85]];
  const olives = [[100, 80], [80, 108], [125, 92], [115, 128], [88, 150]];

  return (
    <svg viewBox="0 0 200 200" className="h-full w-full drop-shadow-xl" aria-hidden="true">
      <circle cx="100" cy="100" r="94" fill="#d98a2b" />
      <circle cx="100" cy="100" r="82" fill="#f0b84a" />
      <circle cx="100" cy="100" r="75" fill="#fbd96b" />
      {pepperoni.map(([x, y]) => (
        <circle key={`p${x}${y}`} cx={x} cy={y} r="13" fill="#c0392b" />
      ))}
      {olives.map(([x, y]) => (
        <circle key={`o${x}${y}`} cx={x} cy={y} r="5" fill="#2f3e2c" />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-orange-100 via-orange-50 to-red-100">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 inline-block rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600">
            🍕 Fresh. Fast. Local.
          </p>
          <h1 className="mb-4 text-4xl font-bold leading-tight text-red-600 md:text-5xl">
            Hot & Fresh Pizza Delivered to Your Door
          </h1>
          <p className="mb-8 max-w-lg text-lg text-gray-700">
            Discover pizza shops near you, browse their menus, and order your favorites in a few clicks.
          </p>
          <Link
            href="/menu"
            className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
          >
            Explore Pizza Menu
          </Link>
        </motion.div>

        <motion.div
          className="mx-auto h-64 w-64 sm:h-80 sm:w-80"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, rotate: 360 }}
          transition={{
            opacity: { duration: 0.6 },
            scale: { duration: 0.6 },
            rotate: { duration: 80, repeat: Infinity, ease: "linear" },
          }}
        >
          <PizzaIllustration />
        </motion.div>
      </div>
    </section>
  );
}