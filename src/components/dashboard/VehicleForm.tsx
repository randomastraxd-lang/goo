"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X, ImageIcon } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { getModelImages } from "@/lib/vehicle-images";
import type { VehicleType, Transmission, FuelType } from "@/types";
import { brands, locations } from "@/data/vehicles";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { GlassCard } from "@/components/ui/GlassCard";

export function VehicleForm() {
  const router = useRouter();
  const { user, addVehicle } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [type, setType] = useState<VehicleType>("car");
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("Maruti Suzuki");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("2023");
  const [transmission, setTransmission] = useState<Transmission>("manual");
  const [fuelType, setFuelType] = useState<FuelType>("petrol");
  const [seats, setSeats] = useState("5");
  const [pricePerDay, setPricePerDay] = useState("");
  const [location, setLocation] = useState("Dhemaji Town");
  const [description, setDescription] = useState("");
  const [features, setFeatures] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [userUploaded, setUserUploaded] = useState(false);
  const [unavailableDates, setUnavailableDates] = useState<string[]>([]);
  const [blockDate, setBlockDate] = useState("");

  useEffect(() => {
    if (userUploaded || !brand || !model) return;
    const catalogImages = getModelImages(brand, model, name || `${brand} ${model}`);
    if (catalogImages.length > 0) setImages(catalogImages);
  }, [brand, model, name, userUploaded]);

  if (!user || (user.role !== "owner" && user.role !== "admin")) {
    return (
      <GlassCard className="text-center py-12">
        <p className="text-slate-500">Please register as a vehicle owner to list vehicles.</p>
        <Button className="mt-4" onClick={() => router.push("/register?role=owner")}>
          Register as Owner
        </Button>
      </GlassCard>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = name || `${brand} ${model}`;
    const finalImages = userUploaded
      ? images
      : images.length > 0
        ? images
        : getModelImages(brand, model, displayName);

    addVehicle({
      name: displayName,
      brand,
      model,
      type,
      year: Number(year),
      transmission,
      fuelType,
      seats: type === "car" ? Number(seats) : undefined,
      pricePerDay: Number(pricePerDay),
      location,
      images: finalImages,
      description,
      features: features.split(",").map((f) => f.trim()).filter(Boolean),
      rating: 5,
      reviewCount: 0,
      available: true,
      featured: false,
      unavailableDates,
    });
    router.push("/dashboard/owner/vehicles");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setUserUploaded(true);
        setImages((prev) => [...prev, dataUrl].slice(0, 5));
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const addBlockedDate = () => {
    if (blockDate && !unavailableDates.includes(blockDate)) {
      setUnavailableDates([...unavailableDates, blockDate]);
      setBlockDate("");
    }
  };

  return (
    <GlassCard>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Select
          label="Vehicle Type"
          value={type}
          onChange={(e) => setType(e.target.value as VehicleType)}
          options={[
            { value: "car", label: "Car" },
            { value: "bike", label: "Bike" },
          ]}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Vehicle Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Maruti Suzuki Swift" />
          <Select
            label="Brand"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            options={brands.filter((b) => b !== "All Brands").map((b) => ({ value: b, label: b }))}
          />
          <Input label="Model" value={model} onChange={(e) => setModel(e.target.value)} placeholder="e.g. Swift, Thar, Hunter 350" required />
          <Input label="Year" type="number" value={year} onChange={(e) => setYear(e.target.value)} required />
          <Select
            label="Transmission"
            value={transmission}
            onChange={(e) => setTransmission(e.target.value as Transmission)}
            options={[
              { value: "manual", label: "Manual" },
              { value: "automatic", label: "Automatic" },
            ]}
          />
          <Select
            label="Fuel Type"
            value={fuelType}
            onChange={(e) => setFuelType(e.target.value as FuelType)}
            options={[
              { value: "petrol", label: "Petrol" },
              { value: "diesel", label: "Diesel" },
              { value: "electric", label: "Electric" },
              { value: "cng", label: "CNG" },
            ]}
          />
          {type === "car" && (
            <Input label="Seats" type="number" value={seats} onChange={(e) => setSeats(e.target.value)} />
          )}
          <Input label="Price per Day (₹)" type="number" value={pricePerDay} onChange={(e) => setPricePerDay(e.target.value)} required />
          <Select
            label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            options={locations.filter((l) => l !== "All Locations").map((l) => ({ value: l, label: l }))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">Description</label>
          <textarea
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-blue-300 focus:outline-none"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <Input
          label="Features (comma separated)"
          value={features}
          onChange={(e) => setFeatures(e.target.value)}
          placeholder="AC, Bluetooth, ABS"
        />

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="block text-sm font-medium text-slate-600">Vehicle Photos</label>
            <span className="text-xs text-slate-400">
              {userUploaded ? "Your uploads (primary)" : "Model-matched photos auto-loaded"}
            </span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileUpload}
          />
          <div className="flex flex-wrap gap-2">
            {images.map((img, i) => (
              <div key={i} className="relative h-24 w-24 overflow-hidden rounded-xl border border-slate-200">
                <img src={img} alt={`Upload ${i + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    const next = images.filter((_, j) => j !== i);
                    setImages(next);
                    if (next.length === 0) setUserUploaded(false);
                  }}
                  className="absolute top-1 right-1 rounded-full bg-red-500 p-0.5"
                >
                  <X className="h-3 w-3 text-white" />
                </button>
                {i === 0 && (
                  <span className="absolute bottom-0 left-0 right-0 bg-blue-600/90 py-0.5 text-center text-[10px] text-white">
                    Cover
                  </span>
                )}
              </div>
            ))}
            {images.length < 5 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-blue-200 bg-blue-50/50 text-blue-600 hover:border-blue-400"
              >
                <Upload className="h-5 w-5" />
                <span className="text-[10px] font-medium">Upload</span>
              </button>
            )}
          </div>
          {!userUploaded && images.length > 0 && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <ImageIcon className="h-3.5 w-3.5" />
              Showing verified {brand} {model} photos. Upload yours to replace.
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">Availability Calendar — Block Dates</label>
          <div className="flex gap-2">
            <Input type="date" value={blockDate} onChange={(e) => setBlockDate(e.target.value)} />
            <Button type="button" variant="secondary" onClick={addBlockedDate}>Block</Button>
          </div>
          {unavailableDates.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {unavailableDates.map((d) => (
                <span key={d} className="flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs text-red-600 border border-red-200">
                  {d}
                  <button type="button" onClick={() => setUnavailableDates(unavailableDates.filter((x) => x !== d))}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={images.length === 0}>
          List Vehicle
        </Button>
      </form>
    </GlassCard>
  );
}
