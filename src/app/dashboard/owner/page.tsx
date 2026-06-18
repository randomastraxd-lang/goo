"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Car, Calendar, IndianRupee, Plus, TrendingUp } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { formatCurrency } from "@/lib/utils";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export default function OwnerDashboard() {
  const router = useRouter();
  const { user, loading, vehicles, bookings } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
    if (!loading && user && user.role === "customer") router.push("/dashboard");
  }, [user, loading, router]);

  if (loading || !user) return null;

  const myVehicles = vehicles.filter((v) => v.ownerId === user.id);
  const myBookings = bookings.filter((b) =>
    myVehicles.some((v) => v.id === b.vehicleId)
  );
  const earnings = myBookings
    .filter((b) => b.status === "confirmed" || b.status === "completed")
    .reduce((s, b) => s + b.totalAmount, 0);

  return (
    <DashboardLayout title="Owner Dashboard">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {[
          { icon: Car, label: "My Vehicles", value: myVehicles.length },
          { icon: Calendar, label: "Active Bookings", value: myBookings.filter((b) => b.status === "confirmed").length },
          { icon: IndianRupee, label: "Total Earnings", value: formatCurrency(earnings) },
          { icon: TrendingUp, label: "Avg. Rating", value: myVehicles.length ? (myVehicles.reduce((s, v) => s + v.rating, 0) / myVehicles.length).toFixed(1) + "★" : "—" },
        ].map((stat) => (
          <GlassCard key={stat.label}>
            <stat.icon className="h-5 w-5 text-blue-600 mb-2" />
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="flex gap-3 mb-6">
        <Link href="/dashboard/owner/add-vehicle">
          <Button><Plus className="h-4 w-4" /> Add Vehicle</Button>
        </Link>
        <Link href="/dashboard/owner/vehicles">
          <Button variant="secondary">Manage Vehicles</Button>
        </Link>
      </div>

      <GlassCard>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Bookings</h2>
        {myBookings.length === 0 ? (
          <p className="text-slate-500 py-4">No bookings yet. List a vehicle to start earning!</p>
        ) : (
          <div className="space-y-3">
            {myBookings.slice(0, 5).map((b) => (
              <div key={b.id} className="flex justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-medium text-slate-900">{b.vehicleName}</p>
                  <p className="text-sm text-slate-400">{b.customerName} · {b.customerPhone}</p>
                </div>
                <p className="font-semibold text-blue-600">{formatCurrency(b.totalAmount)}</p>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </DashboardLayout>
  );
}
