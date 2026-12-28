import { redirect } from "next/navigation";
import ItemDetails from "@/components/ItemDetails";
import { getSession } from "@/lib/session";

export default async function ItemPage({ params }) {
  const { id } = await params;
  const session = await getSession();

  if (!session) redirect("/login");
  if (session.user.isBlocked) redirect("/blocked");

  return <ItemDetails id={id} user={{ id: session.user.id, role: session.user.role }} />;
}