"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2, Edit } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { formatCurrency } from "@/lib/utils";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { VehicleImage } from "@/components/vehicle/VehicleImage";
import { VehiclePricingTable } from "@/components/vehicle/VehiclePricing";

export default function OwnerVehiclesPage() {
  const router = useRouter();
  const { user, loading, vehicles, deleteVehicle, updateVehicle } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) return null;

  const myVehicles = vehicles.filter((v) => v.ownerId === user.id && !v.isFleetAsset);

  return (
    <DashboardLayout title="My Vehicles">
      <div className="mb-6">
        <Link href="/dashboard/owner/add-vehicle">
          <Button>Add New Vehicle</Button>
        </Link>
      </div>

      {myVehicles.length === 0 ? (
        <GlassCard className="text-center py-12">
          <p className="text-slate-500">No vehicles listed yet.</p>
          <Link href="/dashboard/owner/add-vehicle"><Button className="mt-4">List Your First Vehicle</Button></Link>
        </GlassCard>
      ) : (
        <div className="grid gap-4">
          {myVehicles.map((v) => (
            <GlassCard key={v.id}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-xl">
                  <VehicleImage vehicle={v} index={0} fill sizes="144px" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{v.name}</h3>
                    <Badge variant={v.available ? "success" : "warning"}>
                      {v.available ? "Available" : "Unavailable"}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-500">{v.location}</p>
                  <VehiclePricingTable vehicle={v} compact className="mt-2" />
                  <p className="text-sm text-slate-400">{v.rating}★ · {v.reviewCount} reviews</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => updateVehicle(v.id, { available: !v.available })}
                  >
                    <Edit className="h-4 w-4" />
                    {v.available ? "Disable" : "Enable"}
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      const result = deleteVehicle(v.id);
                      if (!result.success) alert(result.error);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
