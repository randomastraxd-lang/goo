"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Shield,
  Award,
  Users,
  Target,
  Heart,
  BadgeCheck,
  FileCheck,
  Lock,
  Headphones,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading, ScrollReveal } from "@/components/home/SectionHeading";
import { getHeroImageForModel } from "@/data/vehicle-image-catalog";

const timeline = [
  { year: "2023", title: "The Idea", description: "Founded in Dhemaji with a vision to solve transportation gaps across Assam." },
  { year: "2024", title: "Platform Launch", description: "Rent Go marketplace goes live with verified vehicles across Upper Assam." },
  { year: "2024", title: "500+ Rentals", description: "Crossed 500 successful rentals across multiple Assam districts." },
  { year: "2025", title: "Statewide Expansion", description: "Expanded coverage to all 34 districts of Assam with growing owner network." },
];

const team = [
  { name: "Rajen Pegu", role: "Founder & CEO", avatar: "RP", bio: "Assam native passionate about local entrepreneurship and statewide mobility." },
  { name: "Priya Borah", role: "Operations Head", avatar: "PB", bio: "Manages fleet quality, owner onboarding, and customer experience." },
  { name: "Ankur Saikia", role: "Tech Lead", avatar: "AS", bio: "Built the platform to bring modern booking to Northeast India." },
  { name: "Meena Dutta", role: "Customer Success", avatar: "MD", bio: "24/7 support champion ensuring every rental is smooth." },
];

const achievements = [
  { value: "500+", label: "Successful Rentals" },
  { value: "120+", label: "Vehicle Owners" },
  { value: "4.8★", label: "Average Rating" },
  { value: "34", label: "Districts Covered" },
];

const trustFeatures = [
  { icon: BadgeCheck, title: "Verified Listings", desc: "RC, insurance & fitness documents checked for every vehicle." },
  { icon: FileCheck, title: "Owner KYC", desc: "Aadhaar and address proof verification before listing approval." },
  { icon: Lock, title: "Secure Payments", desc: "UPI QR codes and COD with digital receipts for every transaction." },
  { icon: Headphones, title: "24/7 Support", desc: "WhatsApp and phone support from our Assam-based team." },
];

const partners = [
  "Assam Tourism",
  "District Transport Offices",
  "Local Auto Association",
  "Northeast Mobility Hub",
  "Digital India Initiative",
  "Verified Owners Network",
];

const galleryImages = [
  { src: getHeroImageForModel("thar"), alt: "Mahindra Thar adventure" },
  { src: getHeroImageForModel("swift"), alt: "Maruti Swift city drive" },
  { src: getHeroImageForModel("hunter"), alt: "Royal Enfield Hunter 350" },
  { src: getHeroImageForModel("duke"), alt: "KTM Duke 390" },
  { src: getHeroImageForModel("i10"), alt: "Hyundai i10 family car" },
  { src: getHeroImageForModel("pulsar"), alt: "Bajaj Pulsar bike" },
];

export function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-sky-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(59,130,246,0.12),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600">
              About Rent Go
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
              Driving Change Across{" "}
              <span className="bg-gradient-to-r from-blue-600 to-sky-400 bg-clip-text text-transparent">
                Assam
              </span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Rent Go is Assam&apos;s technology-driven car and bike rental marketplace,
              connecting vehicle owners with renters across all 34 districts of the state.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Our Story"
                title="Born in Assam, Built for the Northeast"
                description="We saw families struggling to find reliable transport for hospital visits, students commuting to college, and tourists exploring tribal heritage. Rent Go was born to bridge that gap."
              />
              <p className="mt-6 text-slate-600 leading-relaxed">
                What started as a simple idea — let locals rent out their idle vehicles — has grown
                into a trusted platform serving hundreds of renters and owners. We combine the warmth
                of local relationships with the convenience of modern technology.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="grid gap-4 sm:grid-cols-2">
                <GlassCard className="!bg-gradient-to-br !from-blue-600 !to-sky-500 !border-0 text-white">
                  <Target className="h-8 w-8 text-blue-200" />
                  <h3 className="mt-4 text-lg font-bold">Our Mission</h3>
                  <p className="mt-2 text-sm text-blue-100 leading-relaxed">
                    Empower Assam residents to earn from idle vehicles while providing affordable,
                    verified transportation for every journey across the state.
                  </p>
                </GlassCard>
                <GlassCard>
                  <Heart className="h-8 w-8 text-blue-600" />
                  <h3 className="mt-4 text-lg font-bold text-slate-900">Our Vision</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    Become Northeast India&apos;s most trusted peer-to-peer vehicle rental platform,
                    serving all of Assam with local trust and modern technology.
                  </p>
                </GlassCard>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-blue-50/40 to-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Our Journey"
            title="Company Timeline"
            description="From a local idea to a growing platform — here's how Rent Go evolved."
            align="center"
            className="mb-14"
          />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-6 top-0 h-full w-px bg-blue-200 md:left-1/2" />
            {timeline.map((item, i) => (
              <ScrollReveal key={item.title + item.year} delay={i * 0.1}>
                <div className={`relative flex gap-8 pb-10 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : ""} pl-14 md:pl-0`}>
                    <GlassCard hover className="inline-block text-left">
                      <span className="text-sm font-bold text-blue-600">{item.year}</span>
                      <h3 className="mt-1 font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                    </GlassCard>
                  </div>
                  <div className="absolute left-4 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 ring-4 ring-blue-100 md:left-1/2 md:-translate-x-1/2">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>
                  <div className="hidden flex-1 md:block" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Our Team"
            title="The People Behind Rent Go"
            description="A passionate team dedicated to transforming mobility across Assam."
            align="center"
            className="mb-14"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.08}>
                <motion.div whileHover={{ y: -6 }}>
                  <GlassCard hover className="text-center h-full">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-xl font-bold text-white shadow-lg">
                      {member.avatar}
                    </div>
                    <h3 className="mt-4 font-semibold text-slate-900">{member.name}</h3>
                    <p className="text-sm text-blue-600 font-medium">{member.role}</p>
                    <p className="mt-3 text-sm text-slate-500 leading-relaxed">{member.bio}</p>
                  </GlassCard>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50/30">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Trust & Safety"
            title="Your Security Is Our Priority"
            description="Every rental on Rent Go is backed by rigorous verification and local support."
            align="center"
            className="mb-14"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustFeatures.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <GlassCard hover className="text-center h-full">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                    <item.icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 p-8 md:p-12">
            <SectionHeading
              eyebrow="Milestones"
              title="Achievements & Impact"
              align="center"
              className="mb-10 [&_h2]:text-white [&_span]:border-white/20 [&_span]:bg-white/10 [&_span]:text-blue-100"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {achievements.map((a, i) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <p className="font-display text-4xl font-bold text-white">{a.value}</p>
                  <p className="mt-1 text-sm text-blue-100">{a.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Gallery"
            title="Our Fleet in Action"
            description="Premium cars and bikes ready for your next Assam adventure."
            align="center"
            className="mb-14"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((img, i) => (
              <ScrollReveal key={img.alt} delay={i * 0.06}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-blue-100 shadow-lg"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <p className="absolute bottom-4 left-4 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {img.alt}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Partners & Certifications"
            title="Trusted By the Community"
            align="center"
            className="mb-14"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner, i) => (
              <ScrollReveal key={partner} delay={i * 0.05}>
                <GlassCard hover className="flex items-center gap-3 !py-4">
                  <Award className="h-6 w-6 shrink-0 text-blue-600" />
                  <span className="font-medium text-slate-700">{partner}</span>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 md:py-24" id="contact">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <SectionHeading
              eyebrow="Get in Touch"
              title="We'd Love to Hear From You"
              description="Questions about renting, listing, or partnering? Reach out anytime."
            />
            <GlassCard padding="lg">
              <div className="space-y-5">
                {[
                  { icon: MapPin, text: "Dhemaji, Assam 787057 · Serving All Assam" },
                  { icon: Phone, text: "+91 98765 43210", href: "tel:+919876543210" },
                  { icon: Mail, text: "hello@rentgo.in", href: "mailto:hello@rentgo.in" },
                  { icon: Clock, text: "24/7 Support via WhatsApp & Phone" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                      <item.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    {item.href ? (
                      <a href={item.href} className="text-slate-600 hover:text-blue-600 transition-colors">
                        {item.text}
                      </a>
                    ) : (
                      <span className="text-slate-600">{item.text}</span>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-10 text-center shadow-xl md:p-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 to-sky-50/50" />
            <div className="relative">
              <Shield className="mx-auto h-12 w-12 text-blue-600" />
              <h2 className="mt-6 font-display text-3xl font-bold text-slate-900 md:text-4xl">
                Start Your Journey Today
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-slate-600">
                Whether you need a ride or want to earn from your vehicle — Rent Go makes it simple,
                safe, and local.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/marketplace">
                  <Button size="lg">
                    Book a Vehicle
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/list-vehicle">
                  <Button variant="secondary" size="lg">
                    <Users className="h-4 w-4" />
                    List Your Vehicle
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
