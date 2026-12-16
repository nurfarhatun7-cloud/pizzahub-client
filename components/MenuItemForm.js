"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CATEGORIES } from "@/lib/constants";

async function uploadImage(file) {
  const form = new FormData();
  form.append("image", file);
  const res = await fetch("/api/upload", { method: "POST", body: form });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Image upload failed");
  return data.url;
}

export default function MenuItemForm({ initial, submitLabel, onSubmit }) {
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState(initial?.category || CATEGORIES[0]);
  const existingImages = initial?.images || [];

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const files = form.getAll("images").filter((file) => file && file.size > 0);

    if (existingImages.length === 0 && files.length === 0) {
      toast.error("Please choose at least one image");
      return;
    }
    if (files.length > 3) {
      toast.error("You can upload up to 3 images");
      return;
    }

    setLoading(true);
    try {
      let images = existingImages;
      if (files.length > 0) {
        images = await Promise.all(files.map(uploadImage));
      }

      await onSubmit({
        itemName: form.get("itemName"),
        category,
        description: form.get("description"),
        price: form.get("price"),
        location: form.get("location"),
        images,
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "w-full rounded-lg border p-3";

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-2xl bg-white p-6 shadow">
      <input name="itemName" required defaultValue={initial?.itemName} placeholder="Item name" className={inputClass} />

      <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <textarea
        name="description"
        required
        rows={4}
        defaultValue={initial?.description}
        placeholder="Description (at least 10 characters)"
        className={inputClass}
      />

      <input
        name="price"
        type="number"
        min="1"
        step="0.01"
        required
        defaultValue={initial?.price}
        placeholder="Price (USD)"
        className={inputClass}
      />

      <input name="location" required defaultValue={initial?.location} placeholder="Location (area / city)" className={inputClass} />

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Item images (up to 3){initial ? " - leave empty to keep the current images" : ""}
        </label>
        <input name="images" type="file" accept="image/*" multiple className={inputClass} />
      </div>

      {existingImages.length > 0 && (
        <div className="flex gap-2">
          {existingImages.map((src) => (
            <img key={src} src={src} alt="Current" className="h-16 w-16 rounded object-cover" />
          ))}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
      >
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}