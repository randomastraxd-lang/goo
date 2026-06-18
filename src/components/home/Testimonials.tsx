"use client";

import { motion } from "framer-motion";
import { Star, Quote, ThumbsUp } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading, ScrollReveal } from "@/components/home/SectionHeading";

const avgRating =
  testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-transparent to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-14 flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <SectionHeading
            eyebrow="Customer Reviews"
            title="Loved by Dhemaji Locals"
            description="Real stories from renters and owners across Upper Assam."
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex shrink-0 items-center gap-4 rounded-2xl border border-blue-100 bg-white/90 px-6 py-4 shadow-lg backdrop-blur-xl"
          >
            <div className="text-center">
              <p className="font-display text-4xl font-bold text-slate-900">{avgRating.toFixed(1)}</p>
              <div className="mt-1 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <div className="h-12 w-px bg-slate-200" />
            <div>
              <p className="text-2xl font-bold text-slate-900">{testimonials.length}+</p>
              <p className="text-sm text-slate-500">Verified reviews</p>
            </div>
            <ThumbsUp className="hidden h-8 w-8 text-blue-600 sm:block" />
          </motion.div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.1}>
              <motion.div whileHover={{ y: -4 }}>
                <GlassCard hover className="relative h-full">
                  <Quote className="absolute top-6 right-6 h-8 w-8 text-blue-600/15" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`h-4 w-4 ${
                          j < t.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-sm font-bold text-white shadow-md">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{t.name}</p>
                      <p className="text-sm text-slate-400">
                        {t.location} · {t.vehicle}
                      </p>
                    </div>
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
