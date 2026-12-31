"use client";

export default function GlobalError({ error, reset }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="mb-3 text-6xl">⚠️</div>
      <h1 className="mb-2 text-3xl font-bold text-red-600">Something went wrong</h1>
      <p className="mb-4 text-gray-600">We could not load this page. Please try again.</p>

      {error?.message && (
        <p className="mb-6 break-words rounded-lg bg-white p-3 text-xs text-gray-500">
          {error.message}
          {error.digest ? ` (code ${error.digest})` : ""}
        </p>
      )}

      <button
        onClick={() => reset()}
        className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
      >
        Try again
      </button>
    </div>
  );
}