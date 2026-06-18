"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Car, Calendar, IndianRupee, Shield, CheckCircle, XCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { storage } from "@/lib/storage";
import type { User } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export default function AdminPage() {
  const router = useRouter();
  const { user, loading, vehicles, bookings } = useAuth();
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(storage.getUsers());
  }, []);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user || user.role !== "admin") return null;

  const totalRevenue = bookings
    .filter((b) => b.status === "confirmed" || b.status === "completed")
    .reduce((s, b) => s + b.totalAmount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 md:px-6">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">Admin Panel</h1>
            <p className="text-slate-500">DS GOO Platform Management</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {[
          { icon: Users, label: "Total Users", value: users.length },
          { icon: Car, label: "Total Vehicles", value: vehicles.length },
          { icon: Calendar, label: "Total Bookings", value: bookings.length },
          { icon: IndianRupee, label: "Platform Revenue", value: formatCurrency(totalRevenue) },
        ].map((stat) => (
          <GlassCard key={stat.label}>
            <stat.icon className="h-5 w-5 text-blue-600 mb-2" />
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <GlassCard>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">All Vehicles</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {vehicles.map((v) => (
              <div key={v.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
                <div>
                  <p className="font-medium text-slate-900 text-sm">{v.name}</p>
                  <p className="text-xs text-slate-400">{v.ownerName} · {v.location}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={v.available ? "success" : "warning"}>
                    {v.available ? "Live" : "Hidden"}
                  </Badge>
                  {v.featured && <Badge variant="info">Featured</Badge>}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Bookings</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {bookings.length === 0 ? (
              <p className="text-slate-500 text-sm">No bookings yet</p>
            ) : (
              bookings.slice().reverse().map((b) => (
                <div key={b.id} className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex justify-between">
                    <p className="font-medium text-slate-900 text-sm">{b.vehicleName}</p>
                    <Badge variant={b.status === "confirmed" ? "success" : "warning"}>{b.status}</Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{b.customerName} · {b.bookingCode}</p>
                  <p className="text-sm text-blue-600 mt-1">{formatCurrency(b.totalAmount)}</p>
                </div>
              ))
            )}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">User Management</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Email</th>
                  <th className="pb-3 pr-4">Role</th>
                  <th className="pb-3 pr-4">Verified</th>
                  <th className="pb-3">Phone</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-slate-100">
                    <td className="py-3 pr-4 text-slate-900">{u.name}</td>
                    <td className="py-3 pr-4 text-slate-600">{u.email}</td>
                    <td className="py-3 pr-4">
                      <Badge variant={u.role === "admin" ? "warning" : u.role === "owner" ? "info" : "default"}>
                        {u.role}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4">
                      {u.verified ? (
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-400" />
                      )}
                    </td>
                    <td className="py-3 text-slate-600">{u.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
