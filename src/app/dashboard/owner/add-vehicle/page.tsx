"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { VehicleForm } from "@/components/dashboard/VehicleForm";
import { useAuth } from "@/lib/auth";

export default function AddVehiclePage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login?redirect=/dashboard/owner/add-vehicle");
  }, [user, loading, router]);

  if (loading) return null;

  return (
    <DashboardLayout title="List Your Vehicle">
      <VehicleForm />
    </DashboardLayout>
  );
}
