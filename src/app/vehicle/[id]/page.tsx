"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { VehicleDetail } from "@/components/booking/BookingFlow";

export default function VehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { vehicles } = useAuth();
  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) notFound();

  return <VehicleDetail vehicle={vehicle} />;
}
