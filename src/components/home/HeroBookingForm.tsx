"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, MapPin, Car, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { DistrictSelector } from "@/components/ui/DistrictSelector";

export function HeroBookingForm() {
  const router = useRouter();
  const [type, setType] = useState<"car" | "bike" | "all">("all");
  const [pickup, setPickup] = useState("Dhemaji");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const minDate = new Date().toISOString().split("T")[0];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (type !== "all") params.set("type", type);
    if (pickup) params.set("location", pickup);
    router.push(`/marketplace${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="rounded-3xl border border-white/80 bg-white/40 p-5 shadow-[0_8px_32px_rgba(37,99,235,0.15)] backdrop-blur-3xl md:p-6"
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-inner">
          <Search className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Quick Book</p>
          <p className="text-xs text-slate-600">Find your perfect ride in seconds</p>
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
        <DistrictSelector
          label="Pickup District"
          value={pickup}
          onChange={setPickup}
          showAllOption={false}
        />
        <div className="space-y-2">
          <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
            <Calendar className="h-3.5 w-3.5 text-blue-600" />
            Pickup Date
          </label>
          <input
            type="date"
            min={minDate}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm backdrop-blur-md transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <div className="space-y-2">
          <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
            <Calendar className="h-3.5 w-3.5 text-blue-600" />
            Return Date
          </label>
          <input
            type="date"
            min={startDate || minDate}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm backdrop-blur-md transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-5 w-full shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-shadow">
        <Car className="h-4 w-4" />
        Search Available Vehicles
      </Button>

      <p className="mt-3 flex items-center justify-center gap-1 text-xs text-slate-400">
        <MapPin className="h-3 w-3" />
        Serving all 34 districts across Assam
      </p>
    </form>
  );
}
