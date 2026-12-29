"use client";

import { motion } from "framer-motion";

const steps = [
  { number: "1", title: "Browse the Menu", text: "Search by name, filter by category or area, and sort by price." },
  { number: "2", title: "Place Your Order", text: "Choose a delivery date, add your address, and send your request." },
  { number: "3", title: "Enjoy Your Pizza", text: "The restaurant accepts your order and gets it ready for you." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-2 text-center text-3xl font-bold text-red-600">How PizzaHub Works</h2>
        <p className="mb-10 text-center text-gray-600">Three easy steps from craving to doorstep.</p>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="rounded-2xl border bg-orange-50 p-6 text-center"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl font-bold text-white">
                {step.number}
              </span>
              <h3 className="mb-2 font-bold">{step.title}</h3>
              <p className="text-sm text-gray-600">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}