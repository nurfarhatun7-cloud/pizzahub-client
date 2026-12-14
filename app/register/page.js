"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get("name");
    const email = form.get("email");
    const password = form.get("password");
    const image = form.get("image");
    const businessName = form.get("businessName");

    if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      toast.error("Password needs 6+ characters, one uppercase and one lowercase letter");
      return;
    }

    if (role === "vendor" && !businessName) {
      toast.error("Please enter your restaurant name");
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      image: image || undefined,
      role,
      businessName: role === "vendor" ? businessName : undefined,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Sign up failed");
      return;
    }

    toast.success("Account created successfully");
    router.push("/dashboard");
    router.refresh();
  }

  async function handleGoogle() {
    await authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" });
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-1 text-3xl font-bold text-red-600">Join PizzaHub</h1>
        <p className="mb-6 text-gray-600">Create your account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" required placeholder="Full name" className="w-full rounded-lg border p-3" />
          <input name="email" type="email" required placeholder="Email" className="w-full rounded-lg border p-3" />
          <input name="password" type="password" required placeholder="Password" className="w-full rounded-lg border p-3" />
          <input name="image" type="url" placeholder="Profile image URL (optional)" className="w-full rounded-lg border p-3" />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-lg border p-3"
          >
            <option value="customer">Customer</option>
            <option value="vendor">Vendor (Restaurant Owner)</option>
          </select>

          {role === "vendor" && (
            <input name="businessName" placeholder="Restaurant name" className="w-full rounded-lg border p-3" />
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3 text-sm text-gray-400">
          <span className="h-px flex-1 bg-gray-200" /> or <span className="h-px flex-1 bg-gray-200" />
        </div>

        <button
          onClick={handleGoogle}
          className="w-full rounded-lg border p-3 font-semibold hover:bg-orange-50"
        >
          Continue with Google (as Customer)
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-red-600">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}