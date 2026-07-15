import type { Metadata } from "next";
import { ShieldCheck, Snowflake, FileCheck2, Thermometer } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { CertificationsSection } from "@/components/sections/certifications-section";

export const metadata: Metadata = {
  title: "Quality Standards",
  description: "The grading, cold-chain, and documentation standards behind Maple Fresh Foods exports.",
};

const standards = [
  { icon: ShieldCheck, title: "Grading & candling", body: "Every batch is graded and candled before it is cleared for packing and export." },
  { icon: Snowflake, title: "Cold-chain control", body: "Temperature is held from source through packing to arrival, with no break in the chain." },
  { icon: Thermometer, title: "Consistent handling", body: "Standardised handling at each hand-off keeps quality even across a full shipment." },
  { icon: FileCheck2, title: "Export documentation", body: "Compliance paperwork is prepared per shipment, ahead of the buyer's customs process." },
];

export default function QualityStandardsPage() {
  return (
    <>
      <PageHero
        title="Quality standards"
        subtitle="The grading, cold-chain, and documentation discipline behind every Maple Fresh shipment."
        compact
      />

      {/* Standards grid : cream */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2" stagger={0.08}>
            {standards.map((item) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full gap-4 rounded-card border border-line bg-paper p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-fresh-green-tint text-fresh-green-deep">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{item.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Certifications appear here automatically once real documents exist (§8.10) */}
      <CertificationsSection />

      {/* Narrative : deep green band */}
      <section className="bg-fresh-green-deep text-paper">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Reveal className="space-y-5 text-paper/85">
            <h2 className="font-display text-3xl font-bold text-paper">
              Standards a GCC buyer can rely on
            </h2>
            <p>
              Every shipment is graded, candled, and packed under cold-chain conditions,
              with export documentation prepared per shipment ahead of UAE customs
              requirements.
            </p>
            <p>
              As formal certifications are issued, they will be published here alongside the
              documents themselves — not just badge names.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
