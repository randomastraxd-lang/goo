"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { getFleetVehicles } from "@/lib/fleet";
import { filterVehicles, defaultFilters } from "@/lib/vehicles";
import type { VehicleFilters as Filters } from "@/types";
import { VehicleCard } from "@/components/marketplace/VehicleCard";
import { VehicleFiltersPanel } from "@/components/marketplace/VehicleFilters";
import { Button } from "@/components/ui/Button";

function filtersFromSearchParams(params: URLSearchParams): Filters {
  const type = params.get("type");
  const location = params.get("location");
  return {
    ...defaultFilters,
    ...(type === "car" || type === "bike" ? { type } : {}),
    ...(location ? { location } : {}),
  };
}

export function MarketplaceContent() {
  const { vehicles } = useAuth();
  const fleet = getFleetVehicles(vehicles);
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<Filters>(() =>
    filtersFromSearchParams(searchParams)
  );
  const [showFilters, setShowFilters] = useState(false);

  const filtered = filterVehicles(fleet, filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl font-bold text-slate-900 md:text-4xl">
          Vehicle Marketplace
        </h1>
        <p className="mt-2 text-slate-500">
          Browse {fleet.length} official Rent Go fleet cars across Assam
        </p>
      </motion.div>

      <div className="mb-6 flex items-center justify-between md:hidden">
        <p className="text-sm text-slate-500">{filtered.length} vehicles found</p>
        <Button variant="secondary" size="sm" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {showFilters && (
        <div className="mb-6 md:hidden">
          <VehicleFiltersPanel
            filters={filters}
            onChange={setFilters}
            showMobile
            onClose={() => setShowFilters(false)}
          />
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className="hidden md:block">
          <VehicleFiltersPanel filters={filters} onChange={setFilters} />
        </div>

        <div>
          <p className="mb-6 hidden text-sm text-slate-500 md:block">
            {filtered.length} vehicles found
          </p>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="text-slate-500">No vehicles match your filters.</p>
              <Button
                variant="ghost"
                className="mt-4"
                onClick={() => setFilters(defaultFilters)}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((v, i) => (
                <VehicleCard key={v.id} vehicle={v} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
