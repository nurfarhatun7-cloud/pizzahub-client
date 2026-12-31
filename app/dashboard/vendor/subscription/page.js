"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { apiFetch } from "@/lib/api";

const plans = [
  {
    key: "free",
    name: "Free",
    price: "$0",
    features: ["Up to 3 active menu items", "Basic vendor dashboard", "Order management"],
  },
  {
    key: "premium",
    name: "Premium",
    price: "$9.99 / month",
    features: [
      "Unlimited active menu items",
      "Premium vendor badge",
      "Featured placement on the home page",
      "Everything in Free",
    ],
  },
];

export default function SubscriptionPage() {
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);

  async function load() {
    try {
      setStatus(await apiFetch("/api/subscription/status"));
    } catch (err) {
      toast.error(err.message);
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function upgrade() {
    setBusy(true);
    try {
      const data = await apiFetch("/api/subscription/checkout", { method: "POST" });
      window.location.href = data.url;
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  }

  async function change(action) {
    setBusy(true);
    try {
      const data = await apiFetch(`/api/subscription/${action}`, { method: "POST" });
      toast.success(data.message);
      setConfirmCancel(false);
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow">
        <p className="mb-2 font-semibold text-red-600">Could not load your subscription</p>
        <p className="text-sm text-gray-600">{error}</p>
      </div>
    );
  }

  if (!status) return <Loader text="Loading subscription..." />;

  const isPremium = status.plan === "premium";
  const endDate = status.expiresAt ? new Date(status.expiresAt).toLocaleDateString() : "";

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-red-600">Subscription</h1>
      <p className="mb-6 text-gray-600">
        Current plan: <span className="font-semibold capitalize">{status.plan}</span>
      </p>

      {isPremium && (
        <div className="mb-6 rounded-2xl bg-white p-5 shadow">
          {status.cancelAtPeriodEnd ? (
            <>
              <p className="mb-3 text-gray-700">Your Premium plan will end on {endDate}. You keep Premium until then.</p>
              <button
                onClick={() => change("resume")}
                disabled={busy}
                className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                Keep Premium
              </button>
            </>
          ) : (
            <>
              <p className="mb-3 text-gray-700">Your Premium plan renews on {endDate}.</p>
              {confirmCancel ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => change("cancel")}
                    disabled={busy}
                    className="rounded-lg bg-red-600 px-4 py-2 text-white disabled:opacity-60"
                  >
                    Yes, cancel at period end
                  </button>
                  <button onClick={() => setConfirmCancel(false)} className="rounded-lg border px-4 py-2">
                    Keep it
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmCancel(true)}
                  className="rounded-lg border border-red-300 px-4 py-2 text-red-600 hover:bg-red-50"
                >
                  Cancel subscription
                </button>
              )}
            </>
          )}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {plans.map((plan) => {
          const current = status.plan === plan.key;
          return (
            <div
              key={plan.key}
              className={`flex h-full flex-col rounded-2xl bg-white p-6 shadow ${
                plan.key === "premium" ? "border-2 border-red-500" : ""
              }`}
            >
              <h2 className="text-2xl font-bold">{plan.name}</h2>
              <p className="mb-4 mt-1 text-3xl font-bold text-red-600">{plan.price}</p>

              <ul className="mb-6 space-y-2 text-gray-700">
                {plan.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>

              <div className="mt-auto">
                {plan.key === "premium" && !isPremium ? (
                  <button
                    onClick={upgrade}
                    disabled={busy}
                    className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {busy ? "Redirecting to Stripe..." : "Upgrade to Premium"}
                  </button>
                ) : (
                  <button disabled className="w-full rounded-lg border p-3 font-semibold text-gray-500">
                    {current ? "Current plan" : "Included"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-gray-500">Payments run in Stripe test mode. Use the test card 4242 4242 4242 4242.</p>
    </div>
  );
}