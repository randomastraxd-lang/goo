"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { VehicleCard } from "@/components/marketplace/VehicleCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/home/SectionHeading";

export function FeaturedVehicles() {
  const { vehicles } = useAuth();
  const featured = vehicles.filter((v) => v.featured).slice(0, 8);
  const cars = featured.filter((v) => v.type === "car").slice(0, 4);
  const bikes = featured.filter((v) => v.type === "bike").slice(0, 4);

  return (
    <section id="featured" className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/20 to-white pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Fleet"
            title="Premium Cars & Bikes"
            description="Handpicked vehicles from verified owners — from city commuters to adventure SUVs and premium bikes."
          />
          <Link href="/marketplace">
            <Button variant="outline" className="group shrink-0">
              View All Fleet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* Cars row */}
        <div className="mb-10">
          <div className="mb-5 flex items-center gap-3">
            <h3 className="text-lg font-semibold text-slate-900">Luxury Cars</h3>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600">
              {cars.length} available
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cars.map((vehicle, i) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={i} />
            ))}
          </div>
        </div>

        {/* Bikes row */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <h3 className="text-lg font-semibold text-slate-900">Premium Bikes</h3>
            <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-600">
              {bikes.length} available
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bikes.map((vehicle, i) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={i + 4} />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-500"
        >
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          All vehicles verified · Insurance checked · Instant booking
        </motion.div>
      </div>
    </section>
  );
}
