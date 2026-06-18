import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { seedVehicles } from "@/data/vehicles";

const staticRoutes = [
  "",
  "/marketplace",
  "/about",
  "/login",
  "/register",
  "/list-vehicle",
  "/terms",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const vehiclePages: MetadataRoute.Sitemap = seedVehicles.map((v) => ({
    url: `${siteUrl}/vehicle/${v.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...pages, ...vehiclePages];
}
