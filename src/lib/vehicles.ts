import type { Vehicle, VehicleFilters } from "@/types";

export function filterVehicles(vehicles: Vehicle[], filters: VehicleFilters): Vehicle[] {
  return vehicles.filter((v) => {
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
  type: "all",
  brand: "All Brands",
  transmission: "all",
  fuelType: "all",
  minPrice: 0,
  maxPrice: 10000,
  location: "All Locations",
};
