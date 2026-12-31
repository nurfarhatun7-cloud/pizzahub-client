import { redirect } from "next/navigation";
import PaymentResult from "@/components/PaymentResult";
import { getSession } from "@/lib/session";

export default async function PaymentSuccessPage() {
  const session = await getSession();

  if (!session) redirect("/login");
  if (session.user.isBlocked) redirect("/blocked");
  if (session.user.role !== "vendor") redirect("/dashboard");

  return <PaymentResult />;
}