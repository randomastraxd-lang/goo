"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Tag, Clock, Percent, Gift } from "lucide-react";
import { SectionHeading, ScrollReveal } from "@/components/home/SectionHeading";
import { Button } from "@/components/ui/Button";

const offers = [
  {
    icon: Percent,
    badge: "20% OFF",
    title: "Weekend Warrior",
    description: "Book any car Fri–Sun and save 20%. Perfect for family trips to Pasighat.",
    code: "WEEKEND20",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    icon: Gift,
    badge: "FREE DAY",
    title: "Bike Bonanza",
    description: "Rent a bike for 3 days, get the 4th day free. Explore Dhemaji on two wheels.",
    code: "BIKE3PLUS1",
    gradient: "from-sky-500 to-cyan-500",
  },
  {
    icon: Clock,
    badge: "₹500 OFF",
    title: "First Ride Special",
    description: "New to DS GOO? Get ₹500 off your first booking. Register and book today.",
    code: "FIRST500",
    gradient: "from-violet-500 to-purple-600",
  },
];

export function SpecialOffers() {
  return (
    <section id="offers" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Special Offers"
          title="Exclusive Deals & Discounts"
          description="Limited-time offers to make your next adventure even more affordable."
          align="center"
          className="mb-14"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {offers.map((offer, i) => (
            <ScrollReveal key={offer.code} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-lg shadow-blue-500/5"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${offer.gradient}`} />
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${offer.gradient} text-white shadow-lg`}>
                      <offer.icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                      {offer.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">{offer.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{offer.description}</p>
                  <div className="mt-5 flex items-center gap-2 rounded-xl border border-dashed border-blue-200 bg-blue-50/50 px-4 py-2.5">
                    <Tag className="h-4 w-4 text-blue-600" />
                    <code className="text-sm font-semibold text-blue-700">{offer.code}</code>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-10 text-center">
          <Link href="/marketplace">
            <Button size="lg">Browse Deals on Marketplace</Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
