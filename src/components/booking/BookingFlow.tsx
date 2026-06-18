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
} from "lucide-react";
import type { Vehicle, PaymentMethod } from "@/types";
import { useAuth } from "@/lib/auth";
import {
  formatCurrency,
  calculateDays,
  formatDate,
} from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { VehicleGallery, VehicleImage } from "@/components/vehicle/VehicleImage";

interface BookingFlowProps {
  vehicle: Vehicle;
}

const steps = ["Select Dates", "Your Details", "Payment", "Confirmation"];

export function BookingFlow({ vehicle }: BookingFlowProps) {
  const router = useRouter();
  const { user, createBooking } = useAuth();
  const [step, setStep] = useState(0);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [pickupLocation, setPickupLocation] = useState(vehicle.location);
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [bookingCode, setBookingCode] = useState("");

  const totalDays = startDate && endDate ? calculateDays(startDate, endDate) : 0;
  const totalAmount = totalDays * vehicle.pricePerDay;

  const minDate = new Date().toISOString().split("T")[0];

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
      endDate,
      totalDays,
      pricePerDay: vehicle.pricePerDay,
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
                i <= step
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={`text-sm ${i <= step ? "text-slate-900" : "text-slate-400"}`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <div className="mx-2 h-px w-8 bg-slate-200" />
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GlassCard>
            {step === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Select Rental Dates
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Pickup Date"
                    type="date"
                    min={minDate}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                  <Input
                    label="Return Date"
                    type="date"
                    min={startDate || minDate}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
                <Button
                  className="mt-6 w-full"
                  disabled={!startDate || !endDate || totalDays < 1}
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
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 backdrop-blur-sm focus:border-blue-300 focus:outline-none"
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
                  <button
                    onClick={() => setPaymentMethod("upi")}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      paymentMethod === "upi"
                        ? "border-blue-300 bg-blue-50"
                        : "border-slate-200 bg-white hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <QrCode className="h-6 w-6 text-blue-600" />
                      <div>
                        <p className="font-semibold text-slate-900">UPI QR Code Payment</p>
                        <p className="text-sm text-slate-500">Scan & pay instantly via GPay, PhonePe, Paytm</p>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("cod")}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      paymentMethod === "cod"
                        ? "border-blue-300 bg-blue-50"
                        : "border-slate-200 bg-white hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Banknote className="h-6 w-6 text-blue-600" />
                      <div>
                        <p className="font-semibold text-slate-900">Cash on Delivery (COD)</p>
                        <p className="text-sm text-slate-500">Pay at pickup in cash</p>
                      </div>
                    </div>
                  </button>
                </div>

                {paymentMethod === "upi" && (
                  <div className="mt-6 flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="flex h-48 w-48 items-center justify-center rounded-xl bg-slate-100">
                      <QrCode className="h-32 w-32 text-slate-800" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-700">UPI: dsgoo@paytm</p>
                    <p className="text-xs text-slate-500">Scan to pay {formatCurrency(totalAmount)}</p>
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
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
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
                  <p className="mt-1 text-2xl font-bold text-slate-900 font-mono tracking-wider">
                    {bookingCode}
                  </p>
                </div>

                <div className="mt-6 space-y-2 text-sm text-slate-500 text-left">
                  <p>Vehicle: <span className="text-slate-900">{vehicle.name}</span></p>
                  <p>Dates: <span className="text-slate-900">{formatDate(startDate)} – {formatDate(endDate)}</span></p>
                  <p>Total: <span className="text-blue-600 font-semibold">{formatCurrency(totalAmount)}</span></p>
                  <p>Payment: <span className="text-slate-900">{paymentMethod === "upi" ? "UPI QR" : "Cash on Delivery"}</span></p>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Link href="/dashboard/bookings">
                    <Button>View My Bookings</Button>
                  </Link>
                  <Link href="/marketplace">
                    <Button variant="secondary">Browse More</Button>
                  </Link>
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
            {totalDays > 0 && (
              <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>{formatCurrency(vehicle.pricePerDay)} × {totalDays} days</span>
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
            <Badge variant={vehicle.type === "car" ? "info" : "warning"}>
              {vehicle.type}
            </Badge>
            {vehicle.available && <Badge variant="success">Available</Badge>}
            {vehicle.ownerVerified && <Badge variant="success">Verified Owner</Badge>}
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

          <p className="mt-2 text-3xl font-bold text-blue-600">
            {formatCurrency(vehicle.pricePerDay)}
            <span className="text-base font-normal text-slate-500">/day</span>
          </p>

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
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-600">
              {vehicle.ownerName.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-slate-900">{vehicle.ownerName}</p>
              <p className="text-sm text-slate-400">Vehicle Owner</p>
            </div>
            {vehicle.ownerVerified && <Shield className="ml-auto h-5 w-5 text-blue-600" />}
          </div>

          <Button
            size="lg"
            className="mt-8 w-full"
            onClick={() => router.push(`/book/${vehicle.id}`)}
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
}
