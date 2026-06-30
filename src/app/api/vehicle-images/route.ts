import { NextRequest, NextResponse } from "next/server";
import { getModelImages } from "@/lib/vehicle-images";
import { vehicleImageCatalog } from "@/data/vehicle-image-catalog";

const UA = "RENTGO-Rental/1.0 (contact: hello@rentgo.in)";

async function fetchFromWikimedia(brand: string, model: string): Promise<string[]> {
  const query = `${brand} ${model} India`;
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&generator=search" +
    `&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=5` +
    "&prop=imageinfo&iiprop=url|mime&iiurlwidth=1200&format=json";

  const res = await fetch(url, {
    headers: { "User-Agent": UA },
    next: { revalidate: 86400 },
  });

  if (!res.ok) return [];

  const data = await res.json();
  const pages = Object.values(data.query?.pages ?? {}) as Array<{
    title: string;
    imageinfo?: Array<{ thumburl?: string; url?: string; mime?: string }>;
  }>;

  return pages
    .filter((p) => p.imageinfo?.[0]?.mime?.startsWith("image/"))
    .filter((p) => !/\.(pdf|djvu|svg)$/i.test(p.title))
    .map((p) => p.imageinfo![0].thumburl || p.imageinfo![0].url!)
    .filter(Boolean);
}

export async function GET(request: NextRequest) {
  const brand = request.nextUrl.searchParams.get("brand") ?? "";
  const model = request.nextUrl.searchParams.get("model") ?? "";
  const name = request.nextUrl.searchParams.get("name") ?? "";

  if (!brand && !model) {
    return NextResponse.json({ error: "brand and model required" }, { status: 400 });
  }

  const catalog = getModelImages(brand, model, name || `${brand} ${model}`);
  if (catalog.length > 0) {
    return NextResponse.json({ images: catalog, source: "catalog" });
  }

  try {
    const remote = await fetchFromWikimedia(brand, model);
    if (remote.length > 0) {
      return NextResponse.json({ images: remote, source: "wikimedia" });
    }
  } catch {
    /* fall through */
  }

  const fallback = Object.values(vehicleImageCatalog).find(
    (e) =>
      e.brand.toLowerCase().includes(brand.toLowerCase()) ||
      e.model.toLowerCase().includes(model.toLowerCase())
  );

  return NextResponse.json({
    images: fallback?.images ?? ["/vehicles/placeholder.svg"],
    source: "fallback",
  });
}
