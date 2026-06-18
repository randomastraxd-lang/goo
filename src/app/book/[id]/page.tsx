"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { BookingFlow } from "@/components/booking/BookingFlow";

export default function BookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { vehicles } = useAuth();
  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) notFound();

  return <BookingFlow vehicle={vehicle} />;
}
