import DashboardSidebar from "@/components/DashboardSidebar";
import { requireRole } from "@/lib/session";

const links = [
  { label: "Overview", href: "/dashboard/admin" },
  { label: "Manage Users", href: "/dashboard/admin/users" },
  { label: "Manage Menu Items", href: "/dashboard/admin/items" },
  { label: "Transactions", href: "/dashboard/admin/transactions" },
];

export default async function AdminLayout({ children }) {
  await requireRole("admin");

  return (
    <div className="flex min-h-[80vh] flex-col md:flex-row">
      <DashboardSidebar title="Admin Dashboard" links={links} />
      <div className="flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}