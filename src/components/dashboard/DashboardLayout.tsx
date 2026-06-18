"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  Calendar,
  IndianRupee,
  Plus,
  BookOpen,
  Shield,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const customerLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/bookings", label: "My Bookings", icon: BookOpen },
];

const ownerLinks = [
  { href: "/dashboard/owner", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/owner/vehicles", label: "My Vehicles", icon: Car },
  { href: "/dashboard/owner/add-vehicle", label: "Add Vehicle", icon: Plus },
  { href: "/dashboard/owner/bookings", label: "Bookings", icon: Calendar },
  { href: "/dashboard/owner/earnings", label: "Earnings", icon: IndianRupee },
];

const adminLinks = [
  { href: "/admin", label: "Admin Panel", icon: Shield },
];

export function DashboardSidebar({ role }: { role: "customer" | "owner" | "admin" }) {
  const pathname = usePathname();
  const links =
    role === "admin" ? adminLinks : role === "owner" ? ownerLinks : customerLinks;

  return (
    <aside className="space-y-2">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
              active
                ? "bg-blue-100 text-blue-600 border border-blue-200"
                : "text-slate-600 hover:bg-white hover:text-slate-900"
            )}
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </Link>
        );
      })}
    </aside>
  );
}

export function DashboardLayout({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const { user } = useAuth();
  const role = user?.role ?? "customer";

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 md:px-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-slate-900">{title}</h1>
        <p className="mt-1 text-slate-500">Welcome back, {user?.name}</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <DashboardSidebar role={role === "admin" ? "admin" : role === "owner" ? "owner" : "customer"} />
        <div>{children}</div>
      </div>
    </div>
  );
}
