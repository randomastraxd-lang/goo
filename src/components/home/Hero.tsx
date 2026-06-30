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
      {/* Animated Background Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-slate-50" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
        <motion.div
          className="absolute -top-20 -right-20 h-[500px] w-[500px] rounded-full bg-blue-400/20 blur-[100px]"
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 -left-20 h-[600px] w-[600px] rounded-full bg-sky-300/20 blur-[100px]"
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/4 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-indigo-300/15 blur-[100px]"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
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
              className="mb-8 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-200/60 bg-white/80 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-blue-800 shadow-[0_0_20px_rgba(37,99,235,0.1)] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-600 animate-pulse shrink-0" />
              <span className="truncate">Northeast&apos;s #1 Rated</span>
              <span className="flex shrink-0 items-center gap-0.5 rounded-full bg-amber-100 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs text-amber-800 ml-0.5 sm:ml-1">
                <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-amber-500 text-amber-500" />
                4.9
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-6xl xl:text-7xl"
            >
              Drive Your{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 bg-clip-text text-transparent drop-shadow-sm">
                  Adventure
                </span>
                <motion.span
                  className="absolute -bottom-1 sm:-bottom-2 left-0 h-1 sm:h-1.5 w-full rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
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
