"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function OwnerBookingsPage() {
  const router = useRouter();
  const { user, loading, vehicles, bookings, updateBookingStatus } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) return null;

  const myVehicleIds = vehicles.filter((v) => v.ownerId === user.id).map((v) => v.id);
  const myBookings = bookings.filter((b) => myVehicleIds.includes(b.vehicleId));

  return (
    <DashboardLayout title="Manage Bookings">
      {myBookings.length === 0 ? (
        <GlassCard className="text-center py-12">
          <p className="text-slate-500">No bookings for your vehicles yet.</p>
        </GlassCard>
      ) : (
        <div className="space-y-4">
          {myBookings.map((b) => (
            <GlassCard key={b.id}>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{b.vehicleName}</h3>
                    <Badge variant={b.status === "confirmed" ? "success" : "warning"}>{b.status}</Badge>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">
                    {b.customerName} · {b.customerPhone} · {b.customerEmail}
                  </p>
                  <p className="text-sm text-slate-400">
                    {formatDate(b.startDate)} – {formatDate(b.endDate)} · Pickup: {b.pickupLocation}
                  </p>
                  <p className="text-xs text-slate-400 font-mono mt-1">{b.bookingCode}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-lg font-bold text-blue-600">{formatCurrency(b.totalAmount)}</p>
                  {b.status === "confirmed" && (
                    <>
                      <Button size="sm" onClick={() => updateBookingStatus(b.id, "completed")}>
                        Complete
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => updateBookingStatus(b.id, "cancelled")}>
                        Cancel
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
