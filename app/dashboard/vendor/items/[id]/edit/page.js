"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import MenuItemForm from "@/components/MenuItemForm";
import Loader from "@/components/Loader";
import { apiFetch } from "@/lib/api";

export default function EditItemPage() {
  const { id } = useParams();
  const router = useRouter();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch("/api/menu-items/mine")
      .then((data) => setItem(data.items.find((entry) => entry._id === id) || null))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleUpdate(values) {
    await apiFetch(`/api/menu-items/${id}`, { method: "PATCH", body: JSON.stringify(values) });
    toast.success("Item updated");
    router.push("/dashboard/vendor/items");
  }

  if (loading) return <Loader text="Loading item..." />;
  if (!item) return <p className="text-gray-600">Item not found.</p>;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-red-600">Edit Menu Item</h1>
      <MenuItemForm initial={item} submitLabel="Save Changes" onSubmit={handleUpdate} />
    </div>
  );
}