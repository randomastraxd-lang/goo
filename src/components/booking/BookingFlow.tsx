"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  Shield,
  Fuel,
  Settings2,
  Users,
  Check,
  ArrowLeft,
  Calendar,
  CreditCard,
  Banknote,
  QrCode,
  CheckCircle2,
  Building2,
  Clock,
  Download,
} from "lucide-react";
import type { Vehicle, PaymentMethod, RentalDuration } from "@/types";
import { useAuth } from "@/lib/auth";
import {
  formatCurrency,
  calculateDays,
  formatDate,
} from "@/lib/utils";
import {
  calculateBookingTotal,
  getDurationLabel,
  getPriceForDuration,
} from "@/lib/fleet";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { VehicleGallery, VehicleImage } from "@/components/vehicle/VehicleImage";
import { VehiclePricingTable } from "@/components/vehicle/VehiclePricing";

interface BookingFlowProps {
  vehicle: Vehicle;
}

const steps = ["Rental Plan", "Your Details", "Payment", "Confirmation"];

const durationOptions: { value: RentalDuration; label: string; desc: string }[] = [
  { value: "6h", label: "6 Hours", desc: "Half-day trips & errands" },
  { value: "12h", label: "12 Hours", desc: "Full-day local travel" },
  { value: "24h", label: "24 Hours", desc: "Overnight & day trips" },
  { value: "multi", label: "Multiple Days", desc: "Extended journeys" },
];

export function BookingFlow({ vehicle }: BookingFlowProps) {
  const router = useRouter();
  const { user, createBooking } = useAuth();
  const [step, setStep] = useState(0);
  const [rentalDuration, setRentalDuration] = useState<RentalDuration>("24h");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [pickupLocation, setPickupLocation] = useState(vehicle.location);
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [bookingCode, setBookingCode] = useState("");

  const totalDays =
    rentalDuration === "multi" && startDate && endDate
      ? calculateDays(startDate, endDate)
      : 1;
  const totalAmount = calculateBookingTotal(vehicle, rentalDuration, totalDays);
  const minDate = new Date().toISOString().split("T")[0];

  const canContinueStep0 =
    startDate &&
    (rentalDuration !== "multi" || (endDate && totalDays >= 1));

  const handleConfirm = () => {
    if (!user) {
      router.push("/login?redirect=/book/" + vehicle.id);
      return;
    }
    const booking = createBooking({
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      customerId: user.id,
      customerName: name,
      customerPhone: phone,
      customerEmail: email,
      startDate,
      endDate: rentalDuration === "multi" ? endDate : startDate,
      rentalDuration,
      totalDays,
      pricePerDay: vehicle.pricing.hours24,
      totalAmount,
      paymentMethod,
      pickupLocation,
      notes,
    });
    setBookingCode(booking.bookingCode);
    setStep(3);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-28 md:px-6">
      <Link
        href={`/vehicle/${vehicle.id}`}
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" /> Back to vehicle
      </Link>

      <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2 shrink-0">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                i <= step ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"
              }`}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className={`text-sm ${i <= step ? "text-slate-900" : "text-slate-400"}`}>
              {s}
            </span>
            {i < steps.length - 1 && <div className="mx-2 h-px w-8 bg-slate-200" />}
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GlassCard>
            {step === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  Choose Rental Plan
                </h2>
                <p className="text-sm text-slate-500 mb-6">Official Rent Go pricing — select duration and pickup date.</p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {durationOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setRentalDuration(opt.value)}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        rentalDuration === opt.value
                          ? "border-blue-400 bg-blue-50 shadow-md"
                          : "border-slate-200 bg-white hover:border-blue-200"
                      }`}
                    >
                      <p className="font-semibold text-slate-900">{opt.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                      <p className="mt-2 text-lg font-bold text-blue-600">
                        {opt.value === "multi"
                          ? `${formatCurrency(vehicle.pricing.hours24)}/day`
                          : formatCurrency(getPriceForDuration(vehicle, opt.value))}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Pickup Date"
                    type="date"
                    min={minDate}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                  {rentalDuration === "multi" && (
                    <Input
                      label="Return Date"
                      type="date"
                      min={startDate || minDate}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  )}
                </div>

                <Button
                  className="mt-6 w-full"
                  disabled={!canContinueStep0}
                  onClick={() => setStep(1)}
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Your Details</h2>
                <div className="space-y-4">
                  <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
                  <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  <Input label="Phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                  <Input label="Pickup Location" value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} />
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">Notes (optional)</label>
                    <textarea
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-300 focus:outline-none"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any special requests..."
                    />
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button variant="ghost" onClick={() => setStep(0)}>Back</Button>
                  <Button className="flex-1" disabled={!name || !email || !phone} onClick={() => setStep(2)}>
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-blue-600" />
                  Choose Payment Method
                </h2>
                <div className="space-y-3">
                  {[
                    { method: "upi" as const, icon: QrCode, title: "UPI QR Code Payment", desc: "Scan & pay via GPay, PhonePe, Paytm" },
                    { method: "cod" as const, icon: Banknote, title: "Cash on Delivery (COD)", desc: "Pay at pickup in cash" },
                  ].map(({ method, icon: Icon, title, desc }) => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all ${
                        paymentMethod === method
                          ? "border-blue-300 bg-blue-50"
                          : "border-slate-200 bg-white hover:border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <div>
                          <p className="font-semibold text-slate-900">{title}</p>
                          <p className="text-sm text-slate-500">{desc}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {paymentMethod === "upi" && (
                  <div className="mt-6 flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-2 border border-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=YB9Y0G7L3W0Y387595&pn=DS%20GOO&am=${totalAmount}&cu=INR`}
                        alt="UPI Payment QR Code"
                        className="h-full w-full object-contain mix-blend-multiply"
                        crossOrigin="anonymous"
                      />
                    </div>
                    <p className="mt-4 text-sm font-bold text-slate-800">UPI ID: YB9Y0G7L3W0Y387595</p>
                    <p className="text-xs text-slate-500 mb-5">Scan with BharatPe, GPay, Paytm, or PhonePe</p>

                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={async () => {
                        try {
                          const response = await fetch(`https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=upi://pay?pa=YB9Y0G7L3W0Y387595&pn=DS%20GOO&am=${totalAmount}&cu=INR`);
                          const blob = await response.blob();
                          const url = window.URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `RENT-GO-Payment-Rs${totalAmount}.png`;
                          document.body.appendChild(a);
                          a.click();
                          window.URL.revokeObjectURL(url);
                          document.body.removeChild(a);
                        } catch (error) {
                          console.error('Error downloading QR code:', error);
                          alert('Failed to download QR code. Please take a screenshot instead.');
                        }
                      }}
                    >
                      <Download className="mr-2 h-4 w-4" /> Download QR Code
                    </Button>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                  <Button className="flex-1" onClick={handleConfirm}>
                    Confirm Booking
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100"
                >
                  <CheckCircle2 className="h-10 w-10 text-blue-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900">Booking Confirmed!</h2>
                <p className="mt-2 text-slate-500">Your rental has been successfully booked.</p>

                <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-6">
                  <p className="text-sm text-blue-600">Booking ID</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900 font-mono tracking-wider">{bookingCode}</p>
                </div>

                <div className="mt-6 space-y-2 text-sm text-slate-500 text-left">
                  <p>Vehicle: <span className="text-slate-900">{vehicle.name}</span></p>
                  <p>Plan: <span className="text-slate-900">{getDurationLabel(rentalDuration)}</span></p>
                  <p>Dates: <span className="text-slate-900">{formatDate(startDate)}{rentalDuration === "multi" ? ` – ${formatDate(endDate)}` : ""}</span></p>
                  <p>Total: <span className="text-blue-600 font-semibold">{formatCurrency(totalAmount)}</span></p>
                  <p>Payment: <span className="text-slate-900">{paymentMethod === "upi" ? "UPI QR" : "Cash on Delivery"}</span></p>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Link href="/dashboard/bookings"><Button>View My Bookings</Button></Link>
                  <Link href="/marketplace"><Button variant="secondary">Browse More</Button></Link>
                </div>
              </motion.div>
            )}
          </GlassCard>
        </div>

        <div>
          <GlassCard className="sticky top-28">
            <div className="relative aspect-video overflow-hidden rounded-xl mb-4">
              <VehicleImage vehicle={vehicle} index={0} sizes="320px" />
            </div>
            <h3 className="font-bold text-slate-900">{vehicle.name}</h3>
            <p className="text-sm text-slate-500">{vehicle.location}</p>
            {vehicle.isFleetAsset && (
              <Badge variant="info" className="mt-2 gap-1">
                <Building2 className="h-3 w-3" /> Rent Go Fleet
              </Badge>
            )}
            <VehiclePricingTable
              vehicle={vehicle}
              compact={false}
              highlight={rentalDuration === "multi" ? "24h" : rentalDuration}
              className="mt-4"
            />
            {startDate && (
              <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>
                    {getDurationLabel(rentalDuration)}
                    {rentalDuration === "multi" ? ` × ${totalDays} days` : ""}
                  </span>
                  <span className="text-slate-900">{formatCurrency(totalAmount)}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Total</span>
                  <span className="text-blue-600">{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

export function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 md:px-6">
      <div className="grid gap-8 lg:grid-cols-2">
        <VehicleGallery vehicle={vehicle} className="space-y-4" />

        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {vehicle.isFleetAsset && (
              <Badge variant="info" className="gap-1">
                <Building2 className="h-3 w-3" /> Rent Go Official Fleet
              </Badge>
            )}
            {vehicle.available && <Badge variant="success">Available</Badge>}
            {vehicle.ownerVerified && <Badge variant="success">Verified</Badge>}
          </div>

          <h1 className="font-display text-3xl font-bold text-slate-900">{vehicle.name}</h1>
          <p className="mt-1 text-slate-500">{vehicle.brand} · {vehicle.year}</p>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-slate-900">{vehicle.rating}</span>
              <span className="text-slate-400">({vehicle.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-slate-500">
              <MapPin className="h-4 w-4 text-blue-600" />
              {vehicle.location}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-slate-700 mb-3">Official Rental Pricing</p>
            <VehiclePricingTable vehicle={vehicle} />
            <p className="mt-2 text-xs text-slate-400">
              From {formatCurrency(vehicle.pricing.hours6)} for 6 hours · Multi-day at 24h rate
            </p>
          </div>

          <p className="mt-6 text-slate-600 leading-relaxed">{vehicle.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Settings2, label: vehicle.transmission },
              { icon: Fuel, label: vehicle.fuelType },
              ...(vehicle.seats ? [{ icon: Users, label: `${vehicle.seats} seats` }] : []),
              { icon: Shield, label: "Insured" },
            ].map((item, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <item.icon className="mx-auto h-5 w-5 text-blue-600" />
                <p className="mt-1 text-xs text-slate-600 capitalize">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-slate-900 mb-3">Features</h3>
            <div className="flex flex-wrap gap-2">
              {vehicle.features.map((f) => (
                <span key={f} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600">
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-lg font-bold text-white">
              {vehicle.isFleetAsset ? "DS" : vehicle.ownerName.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-slate-900">
                {vehicle.isFleetAsset ? "Rent Go — Company Owned" : vehicle.ownerName}
              </p>
              <p className="text-sm text-slate-400">
                {vehicle.isFleetAsset ? "Official fleet vehicle" : "Vehicle Owner"}
              </p>
            </div>
            {vehicle.ownerVerified && <Shield className="ml-auto h-5 w-5 text-blue-600" />}
          </div>

          <Button size="lg" className="mt-8 w-full" onClick={() => router.push(`/book/${vehicle.id}`)}>
            Book Now — from {formatCurrency(vehicle.pricing.hours6)}
          </Button>
        </div>
      </div>
    </div>
  );
}
