import Link from "next/link";
import { Car, Mail, Phone, MapPin, Share2, Globe, MessageCircle } from "lucide-react";

const footerLinks = {
  company: [
    { label: "About DS GOO", href: "/about" },
    { label: "Marketplace", href: "/marketplace" },
    { label: "List Your Vehicle", href: "/dashboard/owner/add-vehicle" },
    { label: "Contact", href: "/about#contact" },
  ],
  legal: [
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
  support: [
    { label: "FAQ", href: "/#faq" },
    { label: "Trust & Safety", href: "/#trust" },
    { label: "How Booking Works", href: "/#faq" },
  ],
};

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-slate-200 bg-white/95">
      <div className="absolute inset-0 bg-gradient-to-t from-blue-50/50 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700">
                <Car className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-slate-900">DS GOO</span>
                <span className="block text-xs text-blue-600">Dhemaji, Assam</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">
              Dhemaji&apos;s trusted car & bike rental marketplace. Rent vehicles or earn by
              listing yours — built for local needs, powered by technology.
            </p>
            <div className="flex gap-3">
              {[Share2, Globe, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-blue-200 hover:text-blue-600"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-700">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-blue-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-700">
              Support
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-blue-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-700">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                Station Road, Dhemaji, Assam 787057
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                <a href="tel:+919876543210" className="hover:text-blue-600">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                <a href="mailto:hello@dsgoo.in" className="hover:text-blue-600">
                  hello@dsgoo.in
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <Link
                href="/terms"
                className="text-xs text-slate-400 hover:text-slate-500"
              >
                Terms
              </Link>
              <span className="mx-2 text-slate-300">·</span>
              <Link
                href="/privacy"
                className="text-xs text-slate-400 hover:text-slate-500"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 md:flex-row">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} DS GOO – Car & Bike Rental. Proudly serving Dhemaji &
            Assam.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
