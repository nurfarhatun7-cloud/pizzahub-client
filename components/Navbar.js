"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Menu, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const user = session?.user;
  const role = user?.role;

  const roleLinks = {
    vendor: { label: "Add Menu Item", href: "/dashboard/vendor/add-item" },
    customer: { label: "My Orders", href: "/dashboard/customer/orders" },
    admin: { label: "Manage Users", href: "/dashboard/admin/users" },
  };

  async function handleLogout() {
    await authClient.signOut();
    setDropdownOpen(false);
    setMobileOpen(false);
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  }

  const linkClass = "font-medium text-gray-700 hover:text-red-600";

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-bold text-red-600">
          🍕 PizzaHub
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link href="/" className={linkClass}>Home</Link>
          <Link href="/menu" className={linkClass}>Browse Menu</Link>
          {user && roleLinks[role] && (
            <Link href={roleLinks[role].href} className={linkClass}>
              {roleLinks[role].label}
            </Link>
          )}

          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-gray-200" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-full border px-2 py-1 hover:bg-orange-50"
              >
                {user.image ? (
                  <img src={user.image} alt={user.name} className="h-8 w-8 rounded-full object-cover" />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-600 font-bold text-white">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="max-w-28 truncate text-sm font-medium">{user.name}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border bg-white py-2 shadow-lg">
                  <p className="truncate px-4 pb-2 text-xs text-gray-500">{user.email}</p>
                  <Link href="/dashboard" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 hover:bg-orange-50">
                    Dashboard
                  </Link>
                  <Link href={`/dashboard/${role}/profile`} onClick={() => setDropdownOpen(false)} className="block px-4 py-2 hover:bg-orange-50">
                    Profile Settings
                  </Link>
                  <button onClick={handleLogout} className="block w-full px-4 py-2 text-left text-red-600 hover:bg-orange-50">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className={linkClass}>Sign In</Link>
              <Link href="/register" className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="space-y-3 border-t bg-white px-4 py-4 md:hidden">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block">Home</Link>
          <Link href="/menu" onClick={() => setMobileOpen(false)} className="block">Browse Menu</Link>
          {user ? (
            <>
              {roleLinks[role] && (
                <Link href={roleLinks[role].href} onClick={() => setMobileOpen(false)} className="block">
                  {roleLinks[role].label}
                </Link>
              )}
              <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block">Dashboard</Link>
              <Link href={`/dashboard/${role}/profile`} onClick={() => setMobileOpen(false)} className="block">Profile Settings</Link>
              <button onClick={handleLogout} className="block text-red-600">Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={() => setMobileOpen(false)} className="block">Sign In</Link>
              <Link href="/register" onClick={() => setMobileOpen(false)} className="block">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}