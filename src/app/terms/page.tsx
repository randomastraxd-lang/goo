import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-28 md:px-6">
      <h1 className="font-display text-3xl font-bold text-slate-900">Terms & Conditions</h1>
      <p className="mt-2 text-slate-500">Last updated: June 2025</p>

      <GlassCard className="mt-8 prose prose-invert max-w-none">
        <div className="space-y-6 text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-slate-900">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By using DS GOO&apos;s platform, you agree to these terms. DS GOO acts as a
              marketplace connecting vehicle owners and renters in Dhemaji, Assam.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">2. Rental Agreement</h2>
            <p className="mt-2">
              Each booking constitutes a rental agreement between the vehicle owner and renter.
              DS GOO facilitates the connection but is not a party to the rental contract.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">3. Payments</h2>
            <p className="mt-2">
              Renters may pay via UPI QR code or Cash on Delivery (COD). All prices are
              displayed in Indian Rupees (INR) per day unless otherwise stated.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">4. Cancellation</h2>
            <p className="mt-2">
              Free cancellation up to 24 hours before pickup. Cancellations within 24 hours
              incur a 25% fee. No-shows are charged the full booking amount.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">5. Liability</h2>
            <p className="mt-2">
              Vehicle owners are responsible for maintaining roadworthy, insured vehicles.
              Renters are responsible for safe operation and returning vehicles in the same condition.
            </p>
          </section>
        </div>
      </GlassCard>
    </div>
  );
}
