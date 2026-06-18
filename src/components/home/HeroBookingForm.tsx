"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, MapPin, Car, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { locations } from "@/data/vehicles";

export function HeroBookingForm() {
  const router = useRouter();
  const [type, setType] = useState<"car" | "bike" | "all">("all");
  const [pickup, setPickup] = useState("Dhemaji Town");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const minDate = new Date().toISOString().split("T")[0];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (type !== "all") params.set("type", type);
    if (pickup && pickup !== "All Locations") params.set("location", pickup);
    router.push(`/marketplace${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-2xl shadow-blue-500/10 backdrop-blur-2xl md:p-6"
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white">
          <Search className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Quick Book</p>
          <p className="text-xs text-slate-500">Find your perfect ride in seconds</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Select
          label="Vehicle Type"
          value={type}
          onChange={(e) => setType(e.target.value as "car" | "bike" | "all")}
          options={[
            { value: "all", label: "All Vehicles" },
            { value: "car", label: "Cars" },
            { value: "bike", label: "Bikes" },
          ]}
        />
        <Select
          label="Pickup Location"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          options={locations.filter((l) => l !== "All Locations").map((l) => ({ value: l, label: l }))}
        />
        <div className="space-y-2">
          <label className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
            <Calendar className="h-3.5 w-3.5 text-blue-600" />
            Pickup Date
          </label>
          <input
            type="date"
            min={minDate}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <div className="space-y-2">
          <label className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
            <Calendar className="h-3.5 w-3.5 text-blue-600" />
            Return Date
          </label>
          <input
            type="date"
            min={startDate || minDate}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-5 w-full">
        <Car className="h-4 w-4" />
        Search Available Vehicles
      </Button>

      <p className="mt-3 flex items-center justify-center gap-1 text-xs text-slate-400">
        <MapPin className="h-3 w-3" />
        Serving Dhemaji, Silapathar, Jonai & Gogamukh
      </p>
    </form>
  );
}
