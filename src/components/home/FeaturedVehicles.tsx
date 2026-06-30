"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Star } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { getFleetVehicles } from "@/lib/fleet";
import { VehicleCard } from "@/components/marketplace/VehicleCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/home/SectionHeading";

export function FeaturedVehicles() {
  const { vehicles } = useAuth();
  const fleet = getFleetVehicles(vehicles);

  return (
    <section id="featured" className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/20 to-white pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Rent Go Official Fleet"
            title="Company-Owned Premium Cars"
            description="All vehicles below are owned and maintained directly by Rent Go — verified, insured, and ready to book across Assam."
          />
          <Link href="/marketplace">
            <Button variant="outline" className="group shrink-0">
              View Full Fleet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="mb-6 flex items-center gap-3">
          <Building2 className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">Official Fleet</h3>
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600">
            {fleet.length} vehicles available
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {fleet.map((vehicle, i) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-500"
        >
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          6h · 12h · 24h rental plans · Company-owned · Instant booking
        </motion.div>
      </div>
    </section>
  );
}
