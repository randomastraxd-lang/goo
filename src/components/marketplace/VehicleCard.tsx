"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, MapPin, Shield, Fuel, Settings2, Users, Building2 } from "lucide-react";
import type { Vehicle } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { VehicleImage } from "@/components/vehicle/VehicleImage";
import { VehiclePricingTable, VehiclePriceBadge } from "@/components/vehicle/VehiclePricing";

interface VehicleCardProps {
  vehicle: Vehicle;
  index?: number;
}

export function VehicleCard({ vehicle, index = 0 }: VehicleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/vehicle/${vehicle.id}`}>
        <GlassCard hover padding="sm" className="group overflow-hidden h-full">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
            <VehicleImage
              vehicle={vehicle}
              index={0}
              className="transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent" />
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              {vehicle.isFleetAsset && (
                <Badge variant="info" className="gap-1">
                  <Building2 className="h-3 w-3" />
                  Rent Go Fleet
                </Badge>
              )}
              {vehicle.available && <Badge variant="success">Available</Badge>}
            </div>
            <div className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-2.5 py-1 backdrop-blur-sm">
              <VehiclePriceBadge vehicle={vehicle} />
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                {vehicle.name}
              </h3>
              <p className="text-sm text-slate-500">{vehicle.brand} · {vehicle.year}</p>
            </div>

            <VehiclePricingTable vehicle={vehicle} compact />

            <div className="flex flex-wrap gap-2 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Settings2 className="h-3 w-3" />
                {vehicle.transmission}
              </span>
              <span className="flex items-center gap-1">
                <Fuel className="h-3 w-3" />
                {vehicle.fuelType}
              </span>
              {vehicle.seats && (
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {vehicle.seats} seats
                </span>
              )}
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-blue-600" />
                {vehicle.location}
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-slate-900">{vehicle.rating}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                {vehicle.isFleetAsset ? "DS" : vehicle.ownerName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700 truncate">
                  {vehicle.isFleetAsset ? "Rent Go Official Fleet" : vehicle.ownerName}
                </p>
              </div>
              {vehicle.ownerVerified && (
                <Shield className="h-4 w-4 text-blue-600 shrink-0" />
              )}
            </div>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  );
}
