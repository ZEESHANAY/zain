import type { Metadata } from "next";
import { MapleLeafBadge } from "@/components/layout/maple-leaf-badge";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "Why Canadian-Owned Matters",
  description:
    "The trust argument behind Maple Fresh Foods' Canadian ownership, and what it means for GCC buyers.",
};

export default function WhyCanadianOwnedPage() {
  return (
    <>
      <PageHero
        eyebrow="The full argument"
        title="Why Canadian-owned matters"
        compact
      />

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <Reveal className="flex justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-maple-red/10">
            <MapleLeafBadge className="h-8 w-8" />
          </span>
        </Reveal>

        <Reveal delay={0.05} className="mt-8 space-y-5 text-ink-soft">
          <p>
            None of the three benchmark food-export sites we compared ourselves against in this
            market make an ownership-country claim. That is Maple Fresh Foods&apos; specific edge:
            in a market where food-safety provenance is scrutinized closely, being able to point
            to a Canadian registration is a credential, not just a marketing line.
          </p>
          <p>
            Canadian food-safety standards are widely recognized internationally for
            traceability and cold-chain rigor. For a GCC buyer doing due diligence on a new
            supplier, that recognition shortens the trust-building process considerably.
          </p>
          <p>
            Once registration is fully complete, the documentation itself becomes a visible
            credential on this site, not just supporting copy, alongside the certifications
            tracked on our{" "}
            <a
              href="/about/quality-standards"
              className="font-medium text-fresh-green-deep underline-offset-4 hover:underline"
            >
              Quality Standards
            </a>{" "}
            page.
          </p>
        </Reveal>
      </section>

      <CtaBanner
        title="Ready to talk sourcing?"
        subtitle="Reach out for a quote or a general inquiry about upcoming categories."
      />
    </>
  );
}
