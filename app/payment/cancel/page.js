import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function PaymentCancelPage() {
  const session = await getSession();

  if (!session) redirect("/login");
  if (session.user.isBlocked) redirect("/blocked");
  if (session.user.role !== "vendor") redirect("/dashboard");

  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div className="mb-3 text-5xl">↩️</div>
      <h1 className="mb-2 text-3xl font-bold text-red-600">Payment cancelled</h1>
      <p className="mb-6 text-gray-600">No money was taken and your plan did not change. You can try again any time.</p>
      <Link href="/dashboard/vendor/subscription" className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
        Back to subscription
      </Link>
    </div>
  );
}