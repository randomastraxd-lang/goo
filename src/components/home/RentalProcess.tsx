"use client";

import { motion } from "framer-motion";
import { Search, Calendar, CreditCard, Key, CheckCircle2 } from "lucide-react";
import { SectionHeading, ScrollReveal } from "@/components/home/SectionHeading";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Choose Your Ride",
    description: "Browse verified cars & bikes. Filter by type, price, brand, and location across Dhemaji.",
  },
  {
    icon: Calendar,
    step: "02",
    title: "Select Dates",
    description: "Pick your rental dates with our easy calendar. See real-time availability instantly.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Secure Payment",
    description: "Pay via UPI QR code or Cash on Delivery. Transparent pricing with zero hidden fees.",
  },
  {
    icon: Key,
    step: "04",
    title: "Hit the Road",
    description: "Get instant confirmation with a unique booking ID. Pick up and start your journey!",
  },
];

export function RentalProcess() {
  return (
    <section id="process" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/30 to-white pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="Rent in 4 Simple Steps"
          description="From browsing to driving — our streamlined process gets you on the road in under 2 minutes."
          align="center"
          className="mb-16"
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200 md:left-1/2 md:block" />

          <div className="space-y-8 md:space-y-0">
            {steps.map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <div
                  className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -4 }}
                      className="inline-block rounded-2xl border border-blue-100/80 bg-white/90 p-6 shadow-lg shadow-blue-500/5 backdrop-blur-xl text-left"
                    >
                      <span className="text-xs font-bold text-blue-600">STEP {item.step}</span>
                      <h3 className="mt-1 text-xl font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-500 leading-relaxed">{item.description}</p>
                    </motion.div>
                  </div>

                  <div className="relative z-10 flex shrink-0 items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/30"
                    >
                      <item.icon className="h-7 w-7" />
                    </motion.div>
                  </div>

                  <div className="hidden flex-1 md:block" />
                </div>
                {i < steps.length - 1 && <div className="h-8 md:h-16" />}
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm text-blue-700">
            <CheckCircle2 className="h-4 w-4" />
            Average booking time: under 2 minutes
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
