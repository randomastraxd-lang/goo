"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Shield, Star, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { getHeroImageForModel } from "@/data/vehicle-image-catalog";
import { HeroBookingForm } from "@/components/home/HeroBookingForm";
import { HeroVehicleShowcase } from "@/components/home/HeroVehicleShowcase";

const trustPoints = [
  "Verified vehicle owners",
  "Instant booking confirmation",
  "UPI & COD payments",
];

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-24 pb-20">
      {/* Background layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-sky-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_80%,rgba(14,165,233,0.1),transparent_45%)]" />
        <motion.div
          className="absolute top-20 right-[10%] h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 left-[5%] h-64 w-64 rounded-full bg-sky-200/40 blur-3xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left: Copy + Showcase */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/70 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm backdrop-blur-md"
            >
              <Sparkles className="h-4 w-4 text-blue-500" />
              Premium Rentals · All Assam
              <span className="flex items-center gap-0.5 rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-700">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                4.8
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl"
            >
              Drive Your{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 bg-clip-text text-transparent">
                  Adventure
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>
              <br />
              Across Assam
            </motion.h1>

            <HeroVehicleShowcase />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 max-w-lg text-lg text-slate-600 leading-relaxed"
            >
              Luxury car & bike rentals at your fingertips. Book verified vehicles across
              all 34 districts of Assam, or earn by listing yours on the Northeast&apos;s
              fastest-growing rental platform.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-6 space-y-2"
            >
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                  {point}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link href="/marketplace">
                <Button size="lg" className="group">
                  Explore Fleet
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/dashboard/owner/add-vehicle">
                <Button variant="secondary" size="lg">
                  List Your Vehicle
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 flex flex-wrap gap-8 border-t border-slate-200/80 pt-8"
            >
              {[
                { value: "500+", label: "Happy Rentals" },
                { value: "11", label: "Premium Vehicles" },
                { value: "34", label: "Districts Covered" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Booking form + visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:sticky lg:top-28"
          >
            <div className="relative z-10">
              <HeroBookingForm />
            </div>

            {/* Floating vehicle card */}
            <motion.div
              className="absolute -bottom-8 -left-4 z-0 hidden w-48 overflow-hidden rounded-2xl border border-white/80 bg-white/90 shadow-xl backdrop-blur-xl lg:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative h-24">
                <Image
                  src={getHeroImageForModel("thar")}
                  alt="Mahindra Thar"
                  fill
                  className="object-cover"
                  sizes="192px"
                  unoptimized
                />
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-slate-900">Mahindra Thar</p>
                <p className="text-xs text-blue-600 font-medium">from ₹1,999 / 6h</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-4 -right-4 z-20 hidden rounded-2xl border border-blue-100 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-xl lg:flex items-center gap-2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Shield className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-xs text-slate-500">100% Verified</p>
                <p className="text-sm font-semibold text-slate-900">Safe Rentals</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
