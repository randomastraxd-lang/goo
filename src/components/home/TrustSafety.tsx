"use client";

import { motion } from "framer-motion";
import { BadgeCheck, UserCheck, MessageSquare, CreditCard, Phone } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const items = [
  { icon: BadgeCheck, title: "Verified Listings", desc: "RC, insurance & fitness checked" },
  { icon: UserCheck, title: "Owner Verification", desc: "Aadhaar & address proof verified" },
  { icon: MessageSquare, title: "Customer Reviews", desc: "Real ratings from local renters" },
  { icon: CreditCard, title: "Secure Payments", desc: "UPI QR & COD with receipts" },
  { icon: Phone, title: "24/7 Support", desc: "WhatsApp & phone assistance" },
];

export function TrustSafety() {
  return (
    <section id="trust" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Trust & Safety
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 md:text-4xl">
            Rent with Complete Confidence
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <GlassCard className="text-center h-full">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                  <item.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
