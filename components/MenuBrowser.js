"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import ItemCard from "@/components/ItemCard";
import Loader from "@/components/Loader";
import { CATEGORIES } from "@/lib/constants";
import { publicFetch } from "@/lib/public-api";

export default function MenuBrowser({ initialCategory = "", initialQuery = "" }) {
  const [filters, setFilters] = useState({
    q: initialQuery,
    category: CATEGORIES.includes(initialCategory) ? initialCategory : "",
    location: "",
    sort: "newest",
    page: 1,
  });
  const [search, setSearch] = useState({ q: initialQuery, location: "" });
  const [data, setData] = useState({ items: [], total: 0, pages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    const params = new URLSearchParams({
      sort: filters.sort,
      page: String(filters.page),
      limit: "9",
    });
    if (filters.q) params.set("q", filters.q);
    if (filters.category) params.set("category", filters.category);
    if (filters.location) params.set("location", filters.location);

    publicFetch(`/api/menu-items?${params.toString()}`)
      .then((result) => {
        if (!ignore) setData(result);
      })
      .catch((error) => toast.error(error.message))
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [filters]);

  function update(changes) {
    setFilters((current) => ({ ...current, ...changes, page: changes.page || 1 }));
  }

  function handleSearch(e) {
    e.preventDefault();
    update({ q: search.q.trim(), location: search.location.trim() });
  }

  function handleReset() {
    setSearch({ q: "", location: "" });
    setFilters({ q: "", category: "", location: "", sort: "newest", page: 1 });
  }

  const inputClass = "w-full rounded-lg border bg-white p-3";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-red-600">Browse Menu</h1>
      <p className="mb-6 text-gray-600">Search fresh pizzas, sides and drinks from local shops.</p>

      <form onSubmit={handleSearch} className="mb-4 grid gap-3 md:grid-cols-[2fr_1.2fr_auto]">
        <input
          value={search.q}
          onChange={(e) => setSearch({ ...search, q: e.target.value })}
          placeholder="Search by item name"
          className={inputClass}
        />
        <input
          value={search.location}
          onChange={(e) => setSearch({ ...search, location: e.target.value })}
          placeholder="Filter by location"
          className={inputClass}
        />
        <button className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">Search</button>
      </form>

      <div className="mb-8 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <select value={filters.category} onChange={(e) => update({ category: e.target.value })} className={inputClass}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select value={filters.sort} onChange={(e) => update({ sort: e.target.value })} className={inputClass}>
          <option value="newest">Newest first</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>

        <button type="button" onClick={handleReset} className="rounded-lg border bg-white px-6 py-3 font-semibold hover:bg-orange-50">
          Reset
        </button>
      </div>

      {loading ? (
        <Loader text="Loading menu..." />
      ) : data.items.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow">
          <p className="mb-2 text-xl font-semibold">No items found</p>
          <p className="text-gray-600">Try a different search or clear the filters.</p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-gray-600">{data.total} item(s) found</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item) => (
              <ItemCard key={item._id} item={item} />
            ))}
          </div>

          {data.pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                disabled={filters.page <= 1}
                onClick={() => update({ page: filters.page - 1 })}
                className="rounded-lg border bg-white px-4 py-2 disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm">Page {data.page} of {data.pages}</span>
              <button
                disabled={filters.page >= data.pages}
                onClick={() => update({ page: filters.page + 1 })}
                className="rounded-lg border bg-white px-4 py-2 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}