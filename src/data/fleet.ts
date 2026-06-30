import type { Vehicle, VehiclePricing } from "@/types";
import { getCatalogImages } from "@/data/vehicle-image-catalog";
import { locations } from "@/data/assam-districts";

export const FLEET_OWNER_ID = "fleet-rentgo";
export const FLEET_OWNER_NAME = "Rent Go";

export interface FleetTemplate {
  fleetSlug: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  transmission: Vehicle["transmission"];
  fuelType: Vehicle["fuelType"];
  seats: number;
  pricing: VehiclePricing;
  location: string;
  description: string;
  features: string[];
  imageKey: string;
  units?: number;
}

export const officialFleetTemplates: FleetTemplate[] = [
  {
    fleetSlug: "alto",
    name: "Maruti Suzuki Alto",
    brand: "Maruti Suzuki",
    model: "Alto",
    year: 2023,
    transmission: "manual",
    fuelType: "petrol",
    seats: 5,
    pricing: { hours6: 999, hours12: 1499, hours24: 2199 },
    location: "Dhemaji",
    description: "Compact, fuel-efficient hatchback — ideal for city commutes and daily errands across Assam.",
    features: ["AC", "Power Steering", "Bluetooth", "Central Locking", "Dual Airbags"],
    imageKey: "alto",
  },
  {
    fleetSlug: "eon",
    name: "Hyundai Eon",
    brand: "Hyundai",
    model: "Eon",
    year: 2022,
    transmission: "manual",
    fuelType: "petrol",
    seats: 5,
    pricing: { hours6: 999, hours12: 1499, hours24: 2199 },
    location: "Lakhimpur",
    description: "Budget-friendly Hyundai hatchback with excellent mileage for short trips and local travel.",
    features: ["AC", "Power Steering", "Central Locking", "Compact Design"],
    imageKey: "eon",
  },
  {
    fleetSlug: "i10",
    name: "Hyundai i10",
    brand: "Hyundai",
    model: "i10",
    year: 2023,
    transmission: "manual",
    fuelType: "petrol",
    seats: 5,
    pricing: { hours6: 999, hours12: 1499, hours24: 2199 },
    location: "Jorhat",
    description: "Stylish city car with premium interiors — perfect for family outings across Upper Assam.",
    features: ["AC", "Touchscreen", "Reverse Camera", "ABS", "Bluetooth"],
    imageKey: "i10",
  },
  {
    fleetSlug: "swift",
    name: "Maruti Suzuki Swift",
    brand: "Maruti Suzuki",
    model: "Swift",
    year: 2023,
    transmission: "manual",
    fuelType: "petrol",
    seats: 5,
    pricing: { hours6: 1199, hours12: 1799, hours24: 2499 },
    location: "Dibrugarh",
    description: "India's favourite hatchback with sporty handling and reliable performance on Assam roads.",
    features: ["AC", "Apple CarPlay", "Cruise Control", "Alloy Wheels", "6 Airbags"],
    imageKey: "swift",
  },
  {
    fleetSlug: "magnite",
    name: "Nissan Magnite",
    brand: "Nissan",
    model: "Magnite",
    year: 2023,
    transmission: "manual",
    fuelType: "petrol",
    seats: 5,
    pricing: { hours6: 1599, hours12: 1799, hours24: 2499 },
    location: "Golaghat",
    description: "Bold compact SUV with high ground clearance and modern tech for urban and highway drives.",
    features: ["AC", "Touchscreen", "360 Camera", "LED DRLs", "6 Airbags"],
    imageKey: "magnite",
  },
  {
    fleetSlug: "fronx",
    name: "Maruti Suzuki Fronx",
    brand: "Maruti Suzuki",
    model: "Fronx",
    year: 2024,
    transmission: "automatic",
    fuelType: "petrol",
    seats: 5,
    pricing: { hours6: 1599, hours12: 1799, hours24: 2499 },
    location: "Nagaon",
    description: "Modern crossover SUV with premium interiors and smooth automatic drive.",
    features: ["Sunroof", "360 Camera", "Wireless Charging", "6 Airbags", "Head-Up Display"],
    imageKey: "fronx",
  },
  {
    fleetSlug: "scorpio-s11",
    name: "Mahindra Scorpio S11",
    brand: "Mahindra",
    model: "Scorpio S11",
    year: 2023,
    transmission: "manual",
    fuelType: "diesel",
    seats: 7,
    pricing: { hours6: 1999, hours12: 2999, hours24: 3999 },
    location: "Tinsukia",
    description: "Legendary 7-seater SUV built for Assam's terrain, long highway drives, and group travel.",
    features: ["4WD", "Roof Rails", "Touchscreen Nav", "Hill Assist", "7 Seater"],
    imageKey: "scorpio",
  },
  {
    fleetSlug: "thar",
    name: "Mahindra Thar",
    brand: "Mahindra",
    model: "Thar",
    year: 2023,
    transmission: "manual",
    fuelType: "diesel",
    seats: 4,
    pricing: { hours6: 1999, hours12: 2999, hours24: 3799 },
    location: "Dhemaji",
    description: "Iconic 4x4 off-roader for adventure trips to hill routes and rugged Assam terrain.",
    features: ["Convertible Top", "4x4", "Roll Cage", "Adventure Kit", "High Ground Clearance"],
    imageKey: "thar",
  },
  {
    fleetSlug: "bolero-neo",
    name: "Mahindra Bolero Neo",
    brand: "Mahindra",
    model: "Bolero Neo",
    year: 2023,
    transmission: "manual",
    fuelType: "diesel",
    seats: 7,
    pricing: { hours6: 1699, hours12: 2799, hours24: 3499 },
    location: "Sonitpur",
    description: "Spacious MUV perfect for group travel and family trips across Upper Assam.",
    features: ["7 Seater", "Roof AC", "Tough Build", "High Ground Clearance", "Diesel Efficiency"],
    imageKey: "bolero-neo",
  },
  {
    fleetSlug: "innova-crysta",
    name: "Toyota Innova Crysta",
    brand: "Toyota",
    model: "Innova Crysta",
    year: 2023,
    transmission: "manual",
    fuelType: "diesel",
    seats: 7,
    pricing: { hours6: 2499, hours12: 3499, hours24: 4999 },
    location: "Kamrup Metropolitan",
    description: "Premium MPV for comfortable long-distance travel — perfect for family tours and corporate trips.",
    features: ["7 Seater", "Captain Seats", "Rear AC", "Premium Interiors", "Smooth Ride"],
    imageKey: "innova",
  },
  {
    fleetSlug: "bolero-classic",
    name: "Mahindra Bolero Classic",
    brand: "Mahindra",
    model: "Bolero Classic",
    year: 2022,
    transmission: "manual",
    fuelType: "diesel",
    seats: 7,
    pricing: { hours6: 1699, hours12: 2799, hours24: 3499 },
    location: "Cachar",
    description: "Trusted workhorse SUV with rugged build — ideal for rural routes and heavy-duty travel.",
    features: ["7 Seater", "Diesel Engine", "Tough Suspension", "High Load Capacity"],
    imageKey: "bolero-classic",
  },
];

function buildFleetVehicle(template: FleetTemplate, unitIndex = 1): Vehicle {
  const id =
    template.units && template.units > 1
      ? `fleet-${template.fleetSlug}-${unitIndex}`
      : `fleet-${template.fleetSlug}`;

  const displayName =
    template.units && template.units > 1
      ? `${template.name} #${unitIndex}`
      : template.name;

  return {
    id,
    fleetSlug: template.fleetSlug,
    ownerId: FLEET_OWNER_ID,
    ownerName: FLEET_OWNER_NAME,
    ownerVerified: true,
    name: displayName,
    brand: template.brand,
    model: template.model,
    type: "car",
    year: template.year,
    transmission: template.transmission,
    fuelType: template.fuelType,
    seats: template.seats,
    pricing: { ...template.pricing },
    pricePerDay: template.pricing.hours24,
    location: template.location,
    images: [...getCatalogImages(template.imageKey)],
    description: template.description,
    features: template.features,
    rating: 4.8,
    reviewCount: 40,
    available: true,
    featured: true,
    isFleetAsset: true,
    unavailableDates: [],
    createdAt: "2025-01-01T00:00:00.000Z",
  };
}

/** Canonical Rent Go company-owned fleet (11 vehicles) */
export function buildOfficialFleet(): Vehicle[] {
  const vehicles: Vehicle[] = [];
  for (const template of officialFleetTemplates) {
    const count = template.units ?? 1;
    for (let i = 1; i <= count; i++) {
      vehicles.push(buildFleetVehicle(template, i));
    }
  }
  return vehicles;
}

export const seedVehicles = buildOfficialFleet();

export const brands = [
  "All Brands",
  "Maruti Suzuki",
  "Hyundai",
  "Nissan",
  "Mahindra",
  "Toyota",
];

export { locations };
