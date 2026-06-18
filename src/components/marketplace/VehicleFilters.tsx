"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import type { VehicleFilters } from "@/types";
import { brands, locations } from "@/data/vehicles";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { defaultFilters } from "@/lib/vehicles";

interface VehicleFiltersPanelProps {
  filters: VehicleFilters;
  onChange: (filters: VehicleFilters) => void;
  showMobile?: boolean;
  onClose?: () => void;
}

export function VehicleFiltersPanel({
  filters,
  onChange,
  showMobile,
  onClose,
}: VehicleFiltersPanelProps) {
  const update = (partial: Partial<VehicleFilters>) =>
    onChange({ ...filters, ...partial });

  const content = (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          placeholder="Search vehicles..."
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          className="pl-10"
        />
      </div>

      <Select
        label="Vehicle Type"
        value={filters.type}
        onChange={(e) => update({ type: e.target.value as VehicleFilters["type"] })}
        options={[
          { value: "all", label: "All Types" },
          { value: "car", label: "Cars" },
          { value: "bike", label: "Bikes" },
        ]}
      />

      <Select
        label="Brand"
        value={filters.brand}
        onChange={(e) => update({ brand: e.target.value })}
        options={brands.map((b) => ({ value: b, label: b }))}
      />

      <Select
        label="Transmission"
        value={filters.transmission}
        onChange={(e) =>
          update({ transmission: e.target.value as VehicleFilters["transmission"] })
        }
        options={[
          { value: "all", label: "All" },
          { value: "manual", label: "Manual" },
          { value: "automatic", label: "Automatic" },
        ]}
      />

      <Select
        label="Fuel Type"
        value={filters.fuelType}
        onChange={(e) => update({ fuelType: e.target.value as VehicleFilters["fuelType"] })}
        options={[
          { value: "all", label: "All" },
          { value: "petrol", label: "Petrol" },
          { value: "diesel", label: "Diesel" },
          { value: "electric", label: "Electric" },
          { value: "cng", label: "CNG" },
        ]}
      />

      <Select
        label="Location"
        value={filters.location}
        onChange={(e) => update({ location: e.target.value })}
        options={locations.map((l) => ({ value: l, label: l }))}
      />

      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-600">
          Price Range: ₹{filters.minPrice} – ₹{filters.maxPrice}/day
        </label>
        <input
          type="range"
          min={0}
          max={10000}
          step={100}
          value={filters.maxPrice}
          onChange={(e) => update({ maxPrice: Number(e.target.value) })}
          className="w-full accent-blue-600"
        />
      </div>

      <Button
        variant="ghost"
        className="w-full"
        onClick={() => onChange(defaultFilters)}
      >
        Reset Filters
      </Button>

      {showMobile && onClose && (
        <Button className="w-full" onClick={onClose}>
          Apply Filters
        </Button>
      )}
    </div>
  );

  if (showMobile) return content;

  return (
    <GlassCard className="sticky top-28">
      <div className="mb-4 flex items-center gap-2">
        <SlidersHorizontal className="h-4 w-4 text-blue-600" />
        <h3 className="font-semibold text-slate-900">Filters</h3>
      </div>
      {content}
    </GlassCard>
  );
}
