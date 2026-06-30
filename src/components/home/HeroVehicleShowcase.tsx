"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { getFleetVehicles } from "@/lib/fleet";
import { formatCurrency } from "@/lib/utils";
import { normalizeVehiclePricing } from "@/lib/vehicles";
import { DistrictSelector } from "@/components/ui/DistrictSelector";
import { VehicleImage } from "@/components/vehicle/VehicleImage";
import { ALL_LOCATIONS_LABEL } from "@/data/assam-districts";
import type { Vehicle } from "@/types";

function ShowcaseCard({ vehicle }: { vehicle: Vehicle }) {
  const { pricing } = normalizeVehiclePricing(vehicle);

  return (
    <Link
      href={`/vehicle/${vehicle.id}`}
      className="group relative flex w-[260px] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/60 shadow-lg shadow-blue-500/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/80 hover:bg-white/90 hover:shadow-[0_8px_30px_rgba(37,99,235,0.2)] sm:w-[280px]"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-400/20 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />

      <div className="relative aspect-[16/10] overflow-hidden">
        <VehicleImage
          vehicle={vehicle}
          index={0}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="280px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="truncate text-sm font-semibold text-white drop-shadow-sm">
            {vehicle.name}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-lg font-bold text-blue-600">
            {formatCurrency(pricing.hours6)}
            <span className="text-xs font-medium text-slate-400"> / 6h</span>
          </p>
          <span className="flex items-center gap-1 rounded-full bg-blue-50/90 px-2 py-0.5 text-[11px] font-medium text-blue-700">
            <MapPin className="h-3 w-3" />
            {vehicle.location}
          </span>
        </div>
        <p className="text-xs text-slate-500">
          {vehicle.brand} · {vehicle.transmission}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-blue-600 opacity-0 transition-opacity group-hover:opacity-100">
          View details
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

function ShowcaseSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white/60 bg-white/50 backdrop-blur-xl sm:w-[280px]"
        >
          <div className="aspect-[16/10] animate-pulse bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%]" />
          <div className="space-y-3 p-4">
            <div className="h-5 w-24 animate-pulse rounded-lg bg-slate-200" />
            <div className="h-3 w-32 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroVehicleShowcase() {
  const { vehicles, loading } = useAuth();
  const [district, setDistrict] = useState(ALL_LOCATIONS_LABEL);

  const fleet = useMemo(() => getFleetVehicles(vehicles), [vehicles]);

  const filtered = useMemo(() => {
    if (district === ALL_LOCATIONS_LABEL) return fleet;
    return fleet.filter((v) => v.location === district);
  }, [fleet, district]);

  const displayVehicles = filtered.length > 0 ? filtered : fleet;
  const scrollItems = [...displayVehicles, ...displayVehicles];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.6 }}
      className="mt-8"
    >
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1 sm:max-w-xs">
          <DistrictSelector
            value={district}
            onChange={setDistrict}
            label="Explore by District"
          />
        </div>
        <p className="text-sm text-slate-500">
          {filtered.length > 0 ? (
            <>
              <span className="font-semibold text-slate-700">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "vehicle" : "vehicles"}
              {district !== ALL_LOCATIONS_LABEL && (
                <> in <span className="font-medium text-blue-600">{district}</span></>
              )}
            </>
          ) : (
            <>Showing fleet across Assam</>
          )}
        </p>
      </div>

      <div className="relative -mx-4 md:-mx-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent sm:w-24" />

        {loading ? (
          <div className="px-4 md:px-6">
            <ShowcaseSkeleton />
          </div>
        ) : displayVehicles.length === 0 ? (
          <div className="mx-4 rounded-2xl border border-dashed border-blue-200/80 bg-white/50 px-6 py-10 text-center backdrop-blur-md md:mx-6">
            <p className="text-sm text-slate-500">Fleet vehicles loading soon across Assam.</p>
          </div>
        ) : (
          <div className="hero-showcase-scroll overflow-x-auto px-4 pb-2 md:px-6 md:overflow-hidden">
            <div
              className="hero-showcase-track flex w-max gap-4 py-1"
              style={{ "--showcase-count": displayVehicles.length } as CSSProperties}
            >
              {scrollItems.map((vehicle, i) => (
                <ShowcaseCard key={`${vehicle.id}-${i}`} vehicle={vehicle} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
