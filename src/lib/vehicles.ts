import type { Vehicle, VehicleFilters, VehiclePricing } from "@/types";

/** Backfill tiered pricing for legacy vehicles that only stored pricePerDay */
export function normalizeVehiclePricing(vehicle: Vehicle): Vehicle {
  const hasPricing =
    vehicle.pricing &&
    typeof vehicle.pricing.hours6 === "number" &&
    typeof vehicle.pricing.hours12 === "number" &&
    typeof vehicle.pricing.hours24 === "number";

  if (hasPricing) {
    return {
      ...vehicle,
      pricePerDay: vehicle.pricePerDay ?? vehicle.pricing.hours24,
    };
  }

  const dayRate = vehicle.pricePerDay ?? vehicle.pricing?.hours24 ?? 0;
  const pricing: VehiclePricing = {
    hours6: Math.round(dayRate * 0.45),
    hours12: Math.round(dayRate * 0.65),
    hours24: dayRate,
  };

  return { ...vehicle, pricing, pricePerDay: dayRate };
}

export function filterVehicles(vehicles: Vehicle[], filters: VehicleFilters): Vehicle[] {
  return vehicles.filter((v) => {
    if (filters.fleetOnly && !v.isFleetAsset) return false;

    if (filters.search) {
      const q = filters.search.toLowerCase();
      const match =
        v.name.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (filters.type !== "all" && v.type !== filters.type) return false;
    if (filters.brand && filters.brand !== "All Brands" && v.brand !== filters.brand) return false;
    if (filters.transmission !== "all" && v.transmission !== filters.transmission) return false;
    if (filters.fuelType !== "all" && v.fuelType !== filters.fuelType) return false;
    if (v.pricePerDay < filters.minPrice || v.pricePerDay > filters.maxPrice) return false;
    if (
      filters.location &&
      filters.location !== "All Locations" &&
      v.location !== filters.location
    )
      return false;
    return true;
  });
}

export const defaultFilters: VehicleFilters = {
  search: "",
  type: "car",
  brand: "All Brands",
  transmission: "all",
  fuelType: "all",
  minPrice: 0,
  maxPrice: 5000,
  location: "All Locations",
  fleetOnly: false,
};
