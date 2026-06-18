"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function CustomerBookingsPage() {
  const router = useRouter();
  const { user, loading, bookings } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) return null;

  const myBookings = bookings.filter((b) => b.customerId === user.id);

  return (
    <DashboardLayout title="My Bookings">
      {myBookings.length === 0 ? (
        <GlassCard className="text-center py-12">
          <p className="text-slate-500">You haven&apos;t made any bookings yet.</p>
          <Link href="/marketplace"><Button className="mt-4">Find a Vehicle</Button></Link>
        </GlassCard>
      ) : (
        <div className="space-y-4">
          {myBookings.map((b) => (
            <GlassCard key={b.id}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{b.vehicleName}</h3>
                    <Badge variant={b.status === "confirmed" ? "success" : b.status === "cancelled" ? "danger" : "warning"}>
                      {b.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    {formatDate(b.startDate)} – {formatDate(b.endDate)} · {b.totalDays} days
                  </p>
                  <p className="text-xs text-slate-400 font-mono mt-1">ID: {b.bookingCode}</p>
                  <p className="text-sm text-slate-400 mt-1">Pickup: {b.pickupLocation}</p>
                  <p className="text-sm text-slate-400">Payment: {b.paymentMethod === "upi" ? "UPI QR" : "COD"}</p>
                </div>
                <p className="text-xl font-bold text-blue-600">{formatCurrency(b.totalAmount)}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
