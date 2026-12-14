import DashboardSidebar from "@/components/DashboardSidebar";
import { requireRole } from "@/lib/session";

const links = [
  { label: "Overview", href: "/dashboard/vendor" },
  { label: "My Menu Items", href: "/dashboard/vendor/items" },
  { label: "Add Menu Item", href: "/dashboard/vendor/add-item" },
  { label: "Customer Orders", href: "/dashboard/vendor/orders" },
  { label: "Subscription", href: "/dashboard/vendor/subscription" },
  { label: "Profile Settings", href: "/dashboard/vendor/profile" },
];

export default async function VendorLayout({ children }) {
  await requireRole("vendor");

  return (
    <div className="flex min-h-[80vh] flex-col md:flex-row">
      <DashboardSidebar title="Vendor Dashboard" links={links} />
      <div className="flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}