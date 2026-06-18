import { Hero } from "@/components/home/Hero";
import { FeaturedVehicles } from "@/components/home/FeaturedVehicles";
import { WhyChoose } from "@/components/home/WhyChoose";
import { RentalProcess } from "@/components/home/RentalProcess";
import { StatsCounter } from "@/components/home/StatsCounter";
import { ServiceLocations } from "@/components/home/ServiceLocations";
import { SpecialOffers } from "@/components/home/SpecialOffers";
import { TrustSafety } from "@/components/home/TrustSafety";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { CTABanner } from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedVehicles />
      <WhyChoose />
      <RentalProcess />
      <StatsCounter />
      <ServiceLocations />
      <SpecialOffers />
      <TrustSafety />
      <Testimonials />
      <FAQ />
      <CTABanner />
    </>
  );
}
