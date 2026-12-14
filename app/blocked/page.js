import Link from "next/link";

export default function BlockedPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="mb-3 text-3xl font-bold text-red-600">Account blocked</h1>
      <p className="mb-6 text-gray-600">
        Your account has been blocked by an admin. You cannot use protected features.
      </p>
      <Link href="/" className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
        Go to Home
      </Link>
    </div>
  );
}