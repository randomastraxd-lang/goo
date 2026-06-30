"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  IndianRupee,
  CalendarCheck,
  Headphones,
  Lock,
  Zap,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading, ScrollReveal } from "@/components/home/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Vehicle Owners",
    description: "Every owner is identity-verified with document checks before listing.",
    highlight: "100% verified",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description: "Transparent daily rates with no hidden fees — built for local budgets.",
    highlight: "From ₹400/day",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking",
    description: "Book in under 2 minutes with our streamlined 4-step flow.",
    highlight: "< 2 min",
  },
  {
    icon: Headphones,
    title: "Local Support",
    description: "Assam-based team available on WhatsApp and phone 24/7.",
    highlight: "24/7",
  },
  {
    icon: Lock,
    title: "Safe & Secure Rentals",
    description: "Insurance-verified vehicles with secure UPI and COD payments.",
    highlight: "UPI & COD",
  },
  {
    icon: Zap,
    title: "Instant Confirmation",
    description: "Get your unique booking ID immediately after confirmation.",
    highlight: "Instant",
  },
];

export function WhyChoose() {
  return (
    <section id="why-us" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Why Rent Go"
          title="Built for Assam, Designed for You"
          description="The premium rental experience Northeast India deserves — statewide coverage with modern technology."
          align="center"
          className="mb-14"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }}>
                <GlassCard hover className="group relative h-full overflow-hidden">
                  <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-blue-500/5 transition-transform group-hover:scale-150" />
                  <div className="relative">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/15 to-sky-500/15 transition-colors group-hover:from-blue-600/25 group-hover:to-sky-500/25">
                        <feature.icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-blue-600">
                        {feature.highlight}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {feature.description}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
