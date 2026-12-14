import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="mb-4 text-4xl font-bold text-red-600">Hot & Fresh Pizza Delivered to Your Door</h1>
      <p className="mb-6 text-gray-600">The real home page is coming soon.</p>
      <Link href="/menu" className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
        Explore Pizza Menu
      </Link>
    </div>
  );
}