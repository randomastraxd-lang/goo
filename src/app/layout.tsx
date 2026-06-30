import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { siteUrl, siteName, siteDescription } from "@/lib/site";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rent Go – Car & Bike Rental | Assam",
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "car rental Assam",
    "bike rental Assam",
    "Rent Go",
    "vehicle rental Assam",
    "self drive cars Assam",
  ],
  openGraph: {
    title: "Rent Go – Car & Bike Rental",
    description: "Rent Cars & Bikes or Earn by Listing Your Vehicle across Assam",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 antialiased overflow-x-hidden">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 overflow-x-hidden w-full">{children}</main>
          <Footer />
          <WhatsAppButton />
        </AuthProvider>
      </body>
    </html>
  );
}
