import {
  getCatalogImages,
  getCatalogKeyFromFleetId,
  seedVehicleImageKeys,
  vehicleImageCatalog,
} from "@/data/vehicle-image-catalog";

const GENERIC_PATTERNS = [
  "images.unsplash.com",
  "photo-1549317661",
  "photo-1552519507",
  "photo-1558981403",
];

const PLACEHOLDER = "/vehicles/placeholder.svg";

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function isGenericPlaceholder(url: string): boolean {
  return GENERIC_PATTERNS.some((p) => url.includes(p));
}

function isUserUploaded(url: string): boolean {
  return url.startsWith("data:image/") || url.startsWith("blob:");
}

function isLocalVehicleImage(url: string): boolean {
  return url.startsWith("/vehicles/") && !url.includes("placeholder");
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
  return getCatalogImages(key);
}

export function getSeedVehicleImages(vehicleId: string): string[] {
  const key = seedVehicleImageKeys[vehicleId] ?? getCatalogKeyFromFleetId(vehicleId);
  if (!key) return [];
  return getCatalogImages(key);
}

function getCatalogImagesForVehicle(vehicle: {
  id: string;
  brand: string;
  model: string;
  name: string;
}): string[] {
  const fromSeed = getSeedVehicleImages(vehicle.id);
  if (fromSeed.length > 0) return fromSeed;

  return getModelImages(vehicle.brand, vehicle.model, vehicle.name);
}

export function resolveVehicleImages(vehicle: {
  id: string;
  brand: string;
  model: string;
  name: string;
  images: string[];
}): string[] {
  const userImages = vehicle.images.filter(isUserUploaded);
  if (userImages.length > 0) return userImages;

  // Fleet vehicles always use canonical catalog images (ignore stale stored URLs)
  if (vehicle.id.startsWith("fleet-")) {
    const catalog = getCatalogImagesForVehicle(vehicle);
    if (catalog.length > 0) return catalog;
  }

  const localImages = vehicle.images.filter(isLocalVehicleImage);
  if (localImages.length > 0) return localImages;

  const catalog = getCatalogImagesForVehicle(vehicle);
  if (catalog.length > 0) return catalog;

  const cleaned = vehicle.images.filter(
    (url) => !isGenericPlaceholder(url) && !url.includes("upload.wikimedia.org")
  );
  return cleaned.length > 0 ? cleaned : [PLACEHOLDER];
}

export function getPrimaryVehicleImage(vehicle: {
  id: string;
  brand: string;
  model: string;
  name: string;
  images: string[];
}): string {
  return resolveVehicleImages(vehicle)[0] ?? PLACEHOLDER;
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
