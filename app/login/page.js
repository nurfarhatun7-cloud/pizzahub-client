"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const email = form.get("email");
    const password = form.get("password");

    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Invalid email or password");
      return;
    }

    toast.success("Signed in successfully");
    router.push("/dashboard");
    router.refresh();
  }

  async function handleGoogle() {
    await authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" });
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-1 text-3xl font-bold text-red-600">Welcome back</h1>
        <p className="mb-6 text-gray-600">Sign in to your PizzaHub account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="email" type="email" required placeholder="Email" className="w-full rounded-lg border p-3" />
          <input name="password" type="password" required placeholder="Password" className="w-full rounded-lg border p-3" />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3 text-sm text-gray-400">
          <span className="h-px flex-1 bg-gray-200" /> or <span className="h-px flex-1 bg-gray-200" />
        </div>

        <button
          onClick={handleGoogle}
          className="w-full rounded-lg border p-3 font-semibold hover:bg-orange-50"
        >
          Continue with Google
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          New to PizzaHub?{" "}
          <Link href="/register" className="font-semibold text-red-600">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}