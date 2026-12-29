import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="mb-3 text-6xl">🍕</div>
      <h1 className="mb-2 text-4xl font-bold text-red-600">404</h1>
      <p className="mb-6 text-gray-600">Oops! This page does not exist, or it was moved.</p>
      <Link href="/" className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
        Back to Home
      </Link>
    </div>
  );
}