import type { Vehicle, RentalDuration } from "@/types";
import { buildOfficialFleet } from "@/data/fleet";
import { withResolvedImages } from "@/lib/vehicle-images";
import { normalizeVehiclePricing } from "@/lib/vehicles";

/** Merge stored fleet vehicle with canonical template — pricing always from source of truth */
function mergeFleetVehicle(canonical: Vehicle, stored?: Vehicle): Vehicle {
  if (!stored) return withResolvedImages(canonical);

  const merged: Vehicle = {
    ...canonical,
    pricing: { ...canonical.pricing },
    pricePerDay: canonical.pricing.hours24,
    images: [...canonical.images],
  };

  if (stored.available !== undefined) {
    merged.available = stored.available;
  }
  if (stored.unavailableDates !== undefined) {
    merged.unavailableDates = stored.unavailableDates;
  }

  return withResolvedImages(merged);
}

/**
 * Sync official Rent Go fleet into storage.
 * Fleet assets are always restored from canonical data; user-listed vehicles are kept.
 * Fleet vehicles cannot be removed by this sync.
 */
export function syncFleetVehicles(existing: Vehicle[]): Vehicle[] {
  const canonicalFleet = buildOfficialFleet();
  const userVehicles = existing.filter((v) => !v.isFleetAsset);

  const mergedFleet = canonicalFleet.map((canonical) => {
    const stored = existing.find(
      (v) =>
        v.isFleetAsset &&
        (v.id === canonical.id ||
          (v.fleetSlug === canonical.fleetSlug && v.name === canonical.name))
    );
    return mergeFleetVehicle(canonical, stored);
  });

  return [...mergedFleet, ...userVehicles.map((v) => withResolvedImages(normalizeVehiclePricing(v)))];
}

export function isFleetVehicle(vehicle: Pick<Vehicle, "id" | "isFleetAsset">): boolean {
  return vehicle.isFleetAsset || vehicle.id.startsWith("fleet-");
}

export function getFleetVehicles(vehicles: Vehicle[]): Vehicle[] {
  return vehicles.filter((v) => v.isFleetAsset);
}

export function getPriceForDuration(
  vehicle: Vehicle,
  duration: RentalDuration
): number {
  const pricing = normalizeVehiclePricing(vehicle).pricing;
  switch (duration) {
    case "6h":
      return pricing.hours6;
    case "12h":
      return pricing.hours12;
    case "24h":
      return pricing.hours24;
    case "multi":
      return pricing.hours24;
    default:
      return pricing.hours24;
  }
}

export function calculateBookingTotal(
  vehicle: Vehicle,
  duration: RentalDuration,
  totalDays: number
): number {
  const pricing = normalizeVehiclePricing(vehicle).pricing;
  if (duration === "multi") {
    return totalDays * pricing.hours24;
  }
  return getPriceForDuration(vehicle, duration);
}

export function getDurationLabel(duration: RentalDuration): string {
  switch (duration) {
    case "6h":
      return "6 Hours";
    case "12h":
      return "12 Hours";
    case "24h":
      return "24 Hours";
    case "multi":
      return "Multiple Days";
  }
}
