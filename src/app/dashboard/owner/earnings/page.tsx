"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { IndianRupee, TrendingUp, Calendar, Car } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";

export default function EarningsPage() {
  const router = useRouter();
  const { user, loading, vehicles, bookings } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) return null;

  const myVehicleIds = vehicles.filter((v) => v.ownerId === user.id).map((v) => v.id);
  const myBookings = bookings.filter(
    (b) => myVehicleIds.includes(b.vehicleId) && (b.status === "confirmed" || b.status === "completed")
  );
  const totalEarnings = myBookings.reduce((s, b) => s + b.totalAmount, 0);
  const thisMonth = myBookings.filter((b) => {
    const d = new Date(b.createdAt);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const monthlyEarnings = thisMonth.reduce((s, b) => s + b.totalAmount, 0);

  return (
    <DashboardLayout title="Earnings Overview">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {[
          { icon: IndianRupee, label: "Total Earnings", value: formatCurrency(totalEarnings) },
          { icon: TrendingUp, label: "This Month", value: formatCurrency(monthlyEarnings) },
          { icon: Calendar, label: "Total Bookings", value: myBookings.length },
          { icon: Car, label: "Active Vehicles", value: vehicles.filter((v) => v.ownerId === user.id && v.available).length },
        ].map((stat) => (
          <GlassCard key={stat.label}>
            <stat.icon className="h-5 w-5 text-blue-600 mb-2" />
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Earnings History</h2>
        {myBookings.length === 0 ? (
          <p className="text-slate-500 py-4">No earnings yet. Keep your vehicles listed!</p>
        ) : (
          <div className="space-y-3">
            {myBookings.map((b) => (
              <div key={b.id} className="flex justify-between items-center rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-medium text-slate-900">{b.vehicleName}</p>
                  <p className="text-sm text-slate-400">{formatDate(b.createdAt)} · {b.customerName}</p>
                </div>
                <p className="font-bold text-blue-600">+{formatCurrency(b.totalAmount)}</p>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </DashboardLayout>
  );
}
