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
      <h1 className="mb-6 text-3xl font-bold text-red-600">Add Menu Item</h1>
      <MenuItemForm submitLabel="Submit Item" onSubmit={handleCreate} />
    </div>
  );
}