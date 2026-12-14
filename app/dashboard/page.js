import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function DashboardRedirect() {
  const session = await getSession();

  if (!session) redirect("/login");
  if (session.user.isBlocked) redirect("/blocked");

  const role = session.user.role;
  redirect(`/dashboard/${role}`);
}