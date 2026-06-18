"use client";

import { motion } from "framer-motion";
import { MapPin, Mountain, TreePine, Route } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

const areas = [
  {
    name: "Dhemaji Town",
    icon: MapPin,
    description: "City commutes, hospital visits, and daily errands across the district headquarters.",
    badge: "HQ",
  },
  {
    name: "Silapathar",
    icon: Route,
    description: "Cross-border connectivity and market trips along the Brahmaputra belt.",
    badge: "Hub",
  },
  {
    name: "Jonai",
    icon: Mountain,
    description: "Gateway to Arunachal — perfect for border route adventures and tribal tourism.",
    badge: "Border",
  },
  {
    name: "Gogamukh",
    icon: TreePine,
    description: "Rural tourism, agricultural visits, and scenic drives through lush Assam countryside.",
    badge: "Rural",
  },
  {
    name: "Arunachal Border Routes",
    icon: Mountain,
    description: "Off-road capable SUVs and bikes for Pasighat, Along, and frontier exploration.",
    badge: "Adventure",
  },
];

export function DhemajiSpecial() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1593693397698-362cbdbee8d5?auto=format&fit=crop&w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-slate-50/80" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge variant="success">Assam Verified</Badge>
              <Badge variant="info">Local Trust</Badge>
              <Badge>Upper Assam</Badge>
            </div>
            <h2 className="font-display text-3xl font-bold text-slate-900 md:text-4xl leading-tight">
              Proudly Serving Dhemaji & Nearby Areas
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              From the Brahmaputra plains to Arunachal foothills, DS GOO understands local
              transportation needs. Whether you&apos;re a tourist exploring tribal heritage,
              a student heading to college, or a family visiting relatives — we&apos;ve got
              the right vehicle for every journey.
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm">
              <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2">
                <span className="text-2xl font-bold text-blue-600">5+</span>
                <span className="ml-2 text-slate-500">Service Areas</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white px-4 py-2">
                <span className="text-2xl font-bold text-slate-900">100%</span>
                <span className="ml-2 text-slate-500">Local Team</span>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {areas.map((area, i) => (
              <motion.div
                key={area.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={i === 4 ? "sm:col-span-2" : ""}
              >
                <GlassCard hover className="h-full">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100">
                      <area.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-slate-900">{area.name}</h3>
                        <Badge variant="success" className="text-[10px]">
                          {area.badge}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{area.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
