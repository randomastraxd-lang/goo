/**
 * Model-specific vehicle images — each model has unique local photos.
 * Run `node scripts/sync-fleet-images.mjs` to refresh from Wikimedia.
 */

import fleetImages from "@/data/fleet-image-manifest.json";

export interface ModelImageSet {
  brand: string;
  model: string;
  aliases?: string[];
  images: string[];
}

export const vehicleImageCatalog: Record<string, ModelImageSet> = {
  alto: {
    brand: "Maruti Suzuki",
    model: "Alto",
    aliases: ["alto", "alto 800"],
    images: fleetImages.alto,
  },
  eon: {
    brand: "Hyundai",
    model: "Eon",
    aliases: ["hyundai eon", "eon"],
    images: fleetImages.eon,
  },
  i10: {
    brand: "Hyundai",
    model: "i10",
    aliases: ["grand i10", "grand i10 nios", "i10 nios"],
    images: fleetImages.i10,
  },
  swift: {
    brand: "Maruti Suzuki",
    model: "Swift",
    images: fleetImages.swift,
  },
  fronx: {
    brand: "Maruti Suzuki",
    model: "Fronx",
    images: fleetImages.fronx,
  },
  magnite: {
    brand: "Nissan",
    model: "Magnite",
    aliases: ["nissan magnite"],
    images: fleetImages.magnite,
  },
  scorpio: {
    brand: "Mahindra",
    model: "Scorpio",
    aliases: ["scorpio n", "scorpio-n", "scorpio s11", "s11"],
    images: fleetImages.scorpio,
  },
  thar: {
    brand: "Mahindra",
    model: "Thar",
    images: fleetImages.thar,
  },
  "bolero-neo": {
    brand: "Mahindra",
    model: "Bolero Neo",
    aliases: ["bolero neo"],
    images: fleetImages["bolero-neo"],
  },
  "bolero-classic": {
    brand: "Mahindra",
    model: "Bolero Classic",
    aliases: ["bolero classic", "bolero"],
    images: fleetImages["bolero-classic"],
  },
  innova: {
    brand: "Toyota",
    model: "Innova Crysta",
    aliases: ["innova crysta", "innova", "crysta"],
    images: fleetImages.innova,
  },
  hunter: {
    brand: "Royal Enfield",
    model: "Hunter 350",
    aliases: ["hunter", "hunter 350"],
    images: fleetImages.hunter,
  },
  r15: {
    brand: "Yamaha",
    model: "R15",
    aliases: ["r15 v4", "yzf-r15"],
    images: fleetImages.r15,
  },
  duke: {
    brand: "KTM",
    model: "Duke",
    aliases: ["duke 250", "250 duke", "ktm duke 250", "duke 200"],
    images: fleetImages.duke,
  },
  pulsar: {
    brand: "Bajaj",
    model: "Pulsar",
    aliases: ["pulsar ns200", "ns200", "pulsar 200"],
    images: fleetImages.pulsar,
  },
  apache: {
    brand: "TVS",
    model: "Apache",
    aliases: ["apache rtr 160", "apache rtr 160 4v", "rtr 160"],
    images: fleetImages.apache,
  },
};

export const seedVehicleImageKeys: Record<string, string> = {
  "fleet-alto": "alto",
  "fleet-eon": "eon",
  "fleet-i10": "i10",
  "fleet-swift": "swift",
  "fleet-magnite": "magnite",
  "fleet-fronx": "fronx",
  "fleet-scorpio-s11": "scorpio",
  "fleet-thar": "thar",
  "fleet-bolero-neo": "bolero-neo",
  "fleet-innova-crysta": "innova",
  "fleet-bolero-classic": "bolero-classic",
};

export function getCatalogImages(key: string): string[] {
  const images = vehicleImageCatalog[key]?.images ?? [];
  return images.length > 0 ? [...images] : [];
}

export function getHeroImageForModel(modelKey: string): string {
  return getCatalogImages(modelKey)[0] ?? "/vehicles/placeholder.svg";
}

export function getCatalogKeyFromFleetId(vehicleId: string): string | null {
  if (seedVehicleImageKeys[vehicleId]) {
    return seedVehicleImageKeys[vehicleId];
  }
  const match = vehicleId.match(/^fleet-(.+?)(?:-\d+)?$/);
  return match?.[1] ?? null;
}
