import { getSession } from "@/lib/session";

export default async function AdminOverview() {
  const session = await getSession();

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-red-600">Admin Overview</h1>
      <p className="text-gray-600">Welcome, {session.user.name}. Platform stats are coming soon.</p>
    </div>
  );
}