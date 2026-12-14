import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function getSession() {
  return await auth.api.getSession({ headers: await headers() });
}

export async function requireRole(role) {
  const session = await getSession();

  if (!session) redirect("/login");
  if (session.user.isBlocked) redirect("/blocked");
  if (session.user.role !== role) redirect("/dashboard");

  return session;
}