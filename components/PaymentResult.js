"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function PaymentResult() {
  const [state, setState] = useState("checking");

  useEffect(() => {
    let tries = 0;
    let timer;

    async function check() {
      tries += 1;
      try {
        const data = await apiFetch("/api/subscription/status");
        if (data.premiumActive) {
          setState("confirmed");
          return;
        }
      } catch (error) {
        // keep trying
      }

      if (tries >= 10) {
        setState("delayed");
        return;
      }
      timer = setTimeout(check, 3000);
    }

    check();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      {state === "checking" && (
        <>
          <span className="mx-auto mb-4 block h-10 w-10 animate-spin rounded-full border-4 border-red-200 border-t-red-600" />
          <h1 className="mb-2 text-2xl font-bold">Confirming your payment...</h1>
          <p className="text-gray-600">Please wait while we verify it with Stripe. Do not close this page.</p>
        </>
      )}

      {state === "confirmed" && (
        <>
          <div className="mb-3 text-5xl">🎉</div>
          <h1 className="mb-2 text-3xl font-bold text-green-600">Payment successful</h1>
          <p className="mb-6 text-gray-600">Your Premium plan is active. You can now add unlimited menu items.</p>
          <Link href="/dashboard/vendor/subscription" className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
            View my subscription
          </Link>
        </>
      )}

      {state === "delayed" && (
        <>
          <div className="mb-3 text-5xl">⏳</div>
          <h1 className="mb-2 text-2xl font-bold text-yellow-600">Still confirming</h1>
          <p className="mb-6 text-gray-600">
            Your payment has not been confirmed yet. Premium turns on as soon as Stripe confirms it. Check your
            subscription page in a minute.
          </p>
          <Link href="/dashboard/vendor/subscription" className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
            Go to subscription
          </Link>
        </>
      )}
    </div>
  );
}