"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Car, Calendar, IndianRupee, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function CustomerDashboard() {
  const router = useRouter();
  const { user, loading, bookings } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) return null;

  const myBookings = bookings.filter((b) => b.customerId === user.id);
  const upcoming = myBookings.filter((b) => b.status === "confirmed" || b.status === "pending");

  return (
    <DashboardLayout title="My Dashboard">
      <div className="grid gap-6 sm:grid-cols-3 mb-8">
        {[
          { icon: Calendar, label: "Total Bookings", value: myBookings.length },
          { icon: Car, label: "Upcoming", value: upcoming.length },
          { icon: IndianRupee, label: "Total Spent", value: formatCurrency(myBookings.reduce((s, b) => s + b.totalAmount, 0)) },
        ].map((stat) => (
          <GlassCard key={stat.label}>
            <stat.icon className="h-5 w-5 text-blue-600 mb-2" />
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">Recent Bookings</h2>
          <Link href="/dashboard/bookings">
            <Button variant="ghost" size="sm">View All <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
        {myBookings.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-500">No bookings yet</p>
            <Link href="/marketplace"><Button className="mt-4">Browse Vehicles</Button></Link>
          </div>
        ) : (
          <div className="space-y-3">
            {myBookings.slice(0, 5).map((b) => (
              <div key={b.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-medium text-slate-900">{b.vehicleName}</p>
                  <p className="text-sm text-slate-400">{formatDate(b.startDate)} – {formatDate(b.endDate)}</p>
                  <p className="text-xs text-slate-400 font-mono mt-1">{b.bookingCode}</p>
                </div>
                <div className="text-right">
                  <Badge variant={b.status === "confirmed" ? "success" : "warning"}>{b.status}</Badge>
                  <p className="mt-1 text-sm font-semibold text-blue-600">{formatCurrency(b.totalAmount)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </DashboardLayout>
  );
}
