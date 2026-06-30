"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "@/data/faq";
import { cn } from "@/lib/utils";
import { SectionHeading, ScrollReveal } from "@/components/home/SectionHeading";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/30 pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-4 md:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Common Questions"
          description="Everything you need to know about renting with Rent Go."
          align="center"
          className="mb-12"
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <motion.div
                layout
                className={cn(
                  "rounded-2xl border overflow-hidden transition-colors",
                  open === i
                    ? "border-blue-200 bg-white shadow-lg shadow-blue-500/5"
                    : "border-slate-200/80 bg-white/80 backdrop-blur-xl"
                )}
              >
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle
                      className={cn(
                        "h-5 w-5 shrink-0 transition-colors",
                        open === i ? "text-blue-600" : "text-slate-300"
                      )}
                    />
                    <span className="font-medium text-slate-900">{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-blue-600 transition-transform",
                      open === i && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-6 pb-5 pl-14 text-sm leading-relaxed text-slate-500">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
