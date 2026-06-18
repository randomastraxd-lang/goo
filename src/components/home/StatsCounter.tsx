"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Car, Users, MapPin, Star } from "lucide-react";
import { SectionHeading } from "@/components/home/SectionHeading";

const stats = [
  { icon: Car, value: 500, suffix: "+", label: "Successful Rentals" },
  { icon: Users, value: 120, suffix: "+", label: "Vehicle Owners" },
  { icon: MapPin, value: 5, suffix: "", label: "Service Locations" },
  { icon: Star, value: 4.8, suffix: "★", label: "Average Rating", decimal: true },
];

function AnimatedNumber({
  value,
  suffix,
  decimal,
  active,
}: {
  value: number;
  suffix: string;
  decimal?: boolean;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 2000;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, value]);

  const formatted = decimal ? display.toFixed(1) : Math.floor(display).toString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function StatsCounter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-16 md:py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-500" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="By The Numbers"
          title="Trusted Across Upper Assam"
          description="Real impact, real numbers — growing every day with Dhemaji's community."
          align="center"
          className="mb-12 [&_h2]:text-white [&_p]:text-blue-100 [&_span]:border-white/20 [&_span]:bg-white/10 [&_span]:text-blue-100"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center backdrop-blur-xl transition-shadow hover:shadow-xl hover:shadow-black/10"
            >
              <stat.icon className="mx-auto h-8 w-8 text-blue-200" />
              <p className="mt-4 font-display text-4xl font-bold text-white">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  decimal={stat.decimal}
                  active={inView}
                />
              </p>
              <p className="mt-1 text-sm text-blue-100">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
