import DashboardSidebar from "@/components/DashboardSidebar";
import { requireRole } from "@/lib/session";

const links = [
  { label: "Overview", href: "/dashboard/customer" },
  { label: "My Orders", href: "/dashboard/customer/orders" },
  { label: "Profile Settings", href: "/dashboard/customer/profile" },
];

export default async function CustomerLayout({ children }) {
  await requireRole("customer");

  return (
    <div className="flex min-h-[80vh] flex-col md:flex-row">
      <DashboardSidebar title="Customer Dashboard" links={links} />
      <div className="flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}