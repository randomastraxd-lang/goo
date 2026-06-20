"use client";

import { motion } from "framer-motion";
import type { Vehicle } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { normalizeVehiclePricing } from "@/lib/vehicles";

interface VehiclePricingTableProps {
  vehicle: Vehicle;
  compact?: boolean;
  highlight?: "6h" | "12h" | "24h" | null;
  className?: string;
}

export function VehiclePricingTable({
  vehicle,
  compact = false,
  highlight = null,
  className,
}: VehiclePricingTableProps) {
  const { pricing } = normalizeVehiclePricing(vehicle);
  const tiers = [
    { key: "6h" as const, label: "6 Hours", price: pricing.hours6 },
    { key: "12h" as const, label: "12 Hours", price: pricing.hours12 },
    { key: "24h" as const, label: "24 Hours", price: pricing.hours24 },
  ];

  if (compact) {
    return (
      <div className={cn("flex flex-wrap gap-2", className)}>
        {tiers.map((tier) => (
          <span
            key={tier.key}
            className={cn(
              "rounded-lg px-2 py-1 text-xs font-medium",
              highlight === tier.key
                ? "bg-blue-600 text-white"
                : "bg-blue-50 text-blue-700"
            )}
          >
            {tier.label}: {formatCurrency(tier.price)}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-3 gap-3", className)}>
      {tiers.map((tier, i) => (
        <motion.div
          key={tier.key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className={cn(
            "rounded-2xl border p-4 text-center transition-all",
            highlight === tier.key
              ? "border-blue-400 bg-blue-50 shadow-md shadow-blue-500/10"
              : "border-slate-200 bg-white hover:border-blue-200"
          )}
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {tier.label}
          </p>
          <p className="mt-1 text-xl font-bold text-blue-600">{formatCurrency(tier.price)}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function VehiclePriceBadge({ vehicle }: { vehicle: Vehicle }) {
  const { pricing } = normalizeVehiclePricing(vehicle);
  return (
    <div>
      <span className="text-sm font-bold text-blue-600">
        {formatCurrency(pricing.hours6)}
      </span>
      <span className="text-xs text-slate-500"> from · 6h</span>
    </div>
  );
}
