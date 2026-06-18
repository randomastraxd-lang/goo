"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { SectionHeading, ScrollReveal } from "@/components/home/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const locations = [
  { name: "Dhemaji Town", x: 52, y: 38, vehicles: 8, tag: "HQ" },
  { name: "Silapathar", x: 68, y: 55, vehicles: 5, tag: "Hub" },
  { name: "Jonai", x: 78, y: 72, vehicles: 4, tag: "Border" },
  { name: "Gogamukh", x: 35, y: 62, vehicles: 3, tag: "Rural" },
  { name: "Arunachal Routes", x: 88, y: 45, vehicles: 6, tag: "Adventure" },
];

export function ServiceLocations() {
  return (
    <section id="locations" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white to-white pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Service Areas"
          title="Where We Operate"
          description="Pickup and drop-off across Dhemaji district and frontier routes — your ride is never far away."
          align="center"
          className="mb-14"
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          {/* Stylized map */}
          <ScrollReveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-sky-50 to-white shadow-xl shadow-blue-500/10">
              {/* Grid */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              {/* River */}
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                <path
                  d="M0,120 Q100,80 200,130 T400,100"
                  fill="none"
                  stroke="rgba(59,130,246,0.2)"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
              </svg>

              {locations.map((loc, i) => (
                <motion.div
                  key={loc.name}
                  className="absolute"
                  style={{ left: `${loc.x}%`, top: `${loc.y}%`, transform: "translate(-50%, -50%)" }}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                >
                  <motion.div
                    className="absolute -inset-3 rounded-full bg-blue-500/20"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                  />
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/40">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-blue-100 bg-white/95 px-2 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-sm">
                    {loc.name}
                  </div>
                </motion.div>
              ))}

              <div className="absolute bottom-4 left-4 rounded-xl border border-white/80 bg-white/80 px-3 py-2 text-xs text-slate-500 backdrop-blur-md">
                <Navigation className="inline h-3 w-3 mr-1 text-blue-600" />
                Dhemaji District · Assam
              </div>
            </div>
          </ScrollReveal>

          {/* Location cards */}
          <div className="space-y-3">
            {locations.map((loc, i) => (
              <ScrollReveal key={loc.name} delay={i * 0.08}>
                <GlassCard hover className="flex items-center justify-between gap-4 !p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                      <MapPin className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{loc.name}</p>
                      <p className="text-xs text-slate-400">{loc.vehicles} vehicles available</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                    {loc.tag}
                  </span>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
