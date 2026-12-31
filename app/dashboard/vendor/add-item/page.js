"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import MenuItemForm from "@/components/MenuItemForm";
import { apiFetch } from "@/lib/api";

export default function AddItemPage() {
  const router = useRouter();

  async function handleCreate(values) {
    await apiFetch("/api/menu-items", { method: "POST", body: JSON.stringify(values) });
    toast.success("Item submitted. It will appear after admin approval.");
    router.push("/dashboard/vendor/items");
  }

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-red-600">Add Menu Item</h1>
      <p className="mb-6 text-sm text-gray-600">
        The first request after a quiet period can take up to 30 seconds. Please wait, and check
        My Menu Items before submitting again.
      </p>
      <MenuItemForm submitLabel="Submit Item" onSubmit={handleCreate} />
    </div>
  );
}