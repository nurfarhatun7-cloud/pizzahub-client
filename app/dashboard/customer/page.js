import { getSession } from "@/lib/session";

export default async function CustomerOverview() {
  const session = await getSession();

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-red-600">Customer Overview</h1>
      <p className="text-gray-600">Welcome, {session.user.name}. Your order stats are coming soon.</p>
    </div>
  );
}