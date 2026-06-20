"use client";

import { useState } from "react";
import Image from "next/image";
import { resolveVehicleImages } from "@/lib/vehicle-images";
import type { Vehicle } from "@/types";
import { cn } from "@/lib/utils";

const PLACEHOLDER = "/vehicles/placeholder.svg";

interface VehicleImageProps {
  vehicle: Pick<Vehicle, "id" | "brand" | "model" | "name" | "images">;
  index?: number;
  alt?: string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function VehicleImage({
  vehicle,
  index = 0,
  alt,
  fill = true,
  className,
  priority,
  sizes,
}: VehicleImageProps) {
  const resolved = resolveVehicleImages(vehicle);
  const initialSrc = resolved[index] ?? resolved[0] ?? PLACEHOLDER;
  const [src, setSrc] = useState(initialSrc);
  const label = alt ?? `${vehicle.name} — photo ${index + 1}`;

  if (src.startsWith("data:")) {
    return (
      <img
        src={src}
        alt={label}
        className={cn(fill && "absolute inset-0 h-full w-full object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={label}
      fill={fill}
      className={cn("object-cover", className)}
      priority={priority}
      sizes={sizes ?? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
      unoptimized={src.endsWith(".png") || src.endsWith(".webp")}
      onError={() => {
        if (src !== PLACEHOLDER) setSrc(PLACEHOLDER);
      }}
    />
  );
}

export function VehicleGallery({
  vehicle,
  className,
}: {
  vehicle: Pick<Vehicle, "id" | "brand" | "model" | "name" | "images">;
  className?: string;
}) {
  const images = resolveVehicleImages(vehicle);

  return (
    <div className={className}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
        <VehicleImage vehicle={vehicle} index={0} priority sizes="(max-width: 1024px) 100vw, 50vw" />
      </div>
      {images.length > 1 && (
        <div className="mt-2 grid grid-cols-4 gap-2">
          {images.slice(0, 4).map((_, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-xl">
              <VehicleImage vehicle={vehicle} index={i} sizes="120px" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
