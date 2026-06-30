import { GlassCard } from "@/components/ui/GlassCard";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-28 md:px-6">
      <h1 className="font-display text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-slate-500">Last updated: June 2025</p>

      <GlassCard className="mt-8">
        <div className="space-y-6 text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-slate-900">Information We Collect</h2>
            <p className="mt-2">
              We collect name, email, phone number, and booking details when you register or
              make a reservation. Vehicle owners additionally provide vehicle documentation
              for verification purposes.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">How We Use Your Data</h2>
            <p className="mt-2">
              Your information is used to facilitate bookings, verify identities, process
              payments, and provide customer support. We do not sell your personal data to
              third parties.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">Data Security</h2>
            <p className="mt-2">
              We implement industry-standard security measures to protect your data. Payment
              information is processed securely through UPI and is not stored on our servers.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">Contact</h2>
            <p className="mt-2">
              For privacy-related inquiries, contact us at{" "}
              <a href="mailto:privacy@rentgo.in" className="text-blue-600 hover:underline">
                privacy@rentgo.in
              </a>
            </p>
          </section>
        </div>
      </GlassCard>
    </div>
  );
}
