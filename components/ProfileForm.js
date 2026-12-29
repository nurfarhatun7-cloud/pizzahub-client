"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { authClient } from "@/lib/auth-client";

export default function ProfileForm() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [loading, setLoading] = useState(false);
  const user = session?.user;

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = String(form.get("name") || "").trim();
    const businessName = String(form.get("businessName") || "").trim();
    const file = form.get("image");

    if (name.length < 2) {
      toast.error("Name must be at least 2 characters");
      return;
    }
    if (user.role === "vendor" && !businessName) {
      toast.error("Restaurant name is required");
      return;
    }

    setLoading(true);
    try {
      let image = user.image || undefined;

      if (file && file.size > 0) {
        const upload = new FormData();
        upload.append("image", file);
        const res = await fetch("/api/upload", { method: "POST", body: upload });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || "Image upload failed");
        image = data.url;
      }

      const changes = { name, image };
      if (user.role === "vendor") changes.businessName = businessName;

      const { error } = await authClient.updateUser(changes);
      if (error) throw new Error(error.message || "Could not update your profile");

      toast.success("Profile updated successfully");
      router.refresh();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (isPending) return <Loader text="Loading profile..." />;
  if (!user) return <p className="text-gray-600">Please sign in to edit your profile.</p>;

  const inputClass = "w-full rounded-lg border p-3";

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-2xl bg-white p-6 shadow">
      <div className="flex items-center gap-4">
        {user.image ? (
          <img src={user.image} alt={user.name} className="h-16 w-16 rounded-full object-cover" />
        ) : (
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl font-bold text-white">
            {user.name?.charAt(0).toUpperCase()}
          </span>
        )}
        <div>
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm capitalize text-gray-500">{user.role} account</p>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Full name</label>
        <input name="name" required defaultValue={user.name} className={inputClass} />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Email (cannot be changed)</label>
        <input value={user.email} disabled className={`${inputClass} bg-gray-100 text-gray-500`} />
      </div>

      {user.role === "vendor" && (
        <div>
          <label className="mb-1 block text-sm font-medium">Restaurant name</label>
          <input name="businessName" required defaultValue={user.businessName || ""} className={inputClass} />
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium">Profile image (optional)</label>
        <input name="image" type="file" accept="image/*" className={inputClass} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
      >
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}