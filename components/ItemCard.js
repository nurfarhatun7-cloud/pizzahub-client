import Link from "next/link";

export default function ItemCard({ item }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow transition hover:shadow-lg">
      <img src={item.images[0]} alt={item.itemName} className="h-48 w-full object-cover" />

      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-orange-600">{item.category}</p>
        <h3 className="mb-1 line-clamp-1 text-lg font-bold">{item.itemName}</h3>
        <p className="text-sm text-gray-500">📍 {item.location}</p>

        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-600">
          By {item.vendor?.name || "Unknown"}
          {item.vendor?.isPremium && (
            <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-800">
              Premium
            </span>
          )}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xl font-bold text-red-600">${item.price}</span>
          <Link
            href={`/menu/${item._id}`}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}