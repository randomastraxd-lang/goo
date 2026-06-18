import {
  getCatalogImages,
  seedVehicleImageKeys,
  vehicleImageCatalog,
} from "@/data/vehicle-image-catalog";

const GENERIC_PATTERNS = [
  "images.unsplash.com",
  "photo-1549317661",
  "photo-1552519507",
  "photo-1558981403",
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function isGenericPlaceholder(url: string): boolean {
  return GENERIC_PATTERNS.some((p) => url.includes(p));
}

function isUserUploaded(url: string): boolean {
  return url.startsWith("data:image/") || url.startsWith("blob:");
}

export function findCatalogKey(
  brand: string,
  model: string,
  name?: string
): string | null {
  const haystack = normalize(`${brand} ${model} ${name ?? ""}`);

  for (const [key, entry] of Object.entries(vehicleImageCatalog)) {
    const brandMatch =
      haystack.includes(normalize(entry.brand)) ||
      normalize(entry.brand).includes(normalize(brand));
    const modelMatch =
      haystack.includes(normalize(entry.model)) ||
      entry.aliases?.some((alias) => haystack.includes(normalize(alias)));

    if (brandMatch && modelMatch) return key;
  }

  return null;
}

export function getModelImages(brand: string, model: string, name?: string): string[] {
  const key = findCatalogKey(brand, model, name);
  if (!key) return [];
  return [...getCatalogImages(key)];
}

export function getSeedVehicleImages(vehicleId: string): string[] {
  const key = seedVehicleImageKeys[vehicleId];
  if (!key) return [];
  return [...getCatalogImages(key)];
}

export function resolveVehicleImages(vehicle: {
  id: string;
  brand: string;
  model: string;
  name: string;
  images: string[];
}): string[] {
  const userImages = vehicle.images.filter(
    (url) =>
      isUserUploaded(url) ||
      (!isGenericPlaceholder(url) &&
        !url.includes("upload.wikimedia.org") &&
        !url.startsWith("/vehicles/"))
  );

  if (userImages.length > 0) return userImages;

  const hasCustomLocal = vehicle.images.some(
    (url) => url.startsWith("/vehicles/") && !url.includes("placeholder")
  );
  if (hasCustomLocal) return vehicle.images;

  const catalogImages =
    getSeedVehicleImages(vehicle.id) ||
    getModelImages(vehicle.brand, vehicle.model, vehicle.name);

  if (catalogImages.length > 0) return catalogImages;

  const cleaned = vehicle.images.filter((url) => !isGenericPlaceholder(url));
  return cleaned.length > 0 ? cleaned : ["/vehicles/placeholder.svg"];
}

export function getPrimaryVehicleImage(vehicle: {
  id: string;
  brand: string;
  model: string;
  name: string;
  images: string[];
}): string {
  return resolveVehicleImages(vehicle)[0];
}

export function withResolvedImages<T extends {
  id: string;
  brand: string;
  model: string;
  name: string;
  images: string[];
}>(vehicle: T): T {
  return { ...vehicle, images: resolveVehicleImages(vehicle) };
}
