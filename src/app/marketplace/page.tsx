import { Suspense } from "react";
import { MarketplaceContent } from "@/components/marketplace/MarketplaceContent";

export const metadata = {
  title: "Marketplace",
  description: "Browse verified cars and bikes for rent in Dhemaji, Assam",
};

export default function MarketplacePage() {
  return (
    <Suspense>
      <MarketplaceContent />
    </Suspense>
  );
}
