import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { StickyScrollReveal } from "@/components/motion/sticky-scroll-reveal";
import { FacilityVideo } from "@/components/motion/facility-video";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { ourFarms } from "@/content/businesses";

export const metadata: Metadata = {
  title: "Our Farms",
  description:
    "Maple Fresh Foods' sourcing and production facilities, and the cold-chain story behind every shipment.",
};

/**
 * §9.2 Our Farms — the primary differentiator page. Sticky Scroll Reveal
 * (§14.5) is the primary treatment, given the most motion care on the site;
 * paired with the full facilities walkthrough video (§12, the most important
 * video on the site) and the widest gallery.
 */
export default function OurFarmsPage() {
  return (
    <>
      <PageHero
        eyebrow="The differentiator"
        title="Our farms"
        subtitle="Every shipment traces back to a real production partner, not an anonymous supply pool."
        image={ourFarms.heroImage}
      />

      {/* Facilities walkthrough video : deep green band */}
      <section className="bg-fresh-green-deep text-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal className="mb-8 max-w-[52ch]">
            <h2 className="font-display text-3xl font-bold">Inside our facilities</h2>
            <p className="mt-3 text-paper/80">
              A walk through how product is sourced, graded, held under cold chain, and
              prepared for export.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <FacilityVideo video={ourFarms.video} />
          </Reveal>
        </div>
      </section>

      {/* Sticky scroll reveal story : cream */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <StickyScrollReveal steps={ourFarms.storySteps} images={ourFarms.galleryImages.slice(0, 4)} />
        </div>
      </section>

      {/* Widest gallery on the site : paper */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink">Facility gallery</h2>
          </Reveal>
          <StaggerGroup className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4" stagger={0.06}>
            {ourFarms.galleryImages.map((img) => (
              <StaggerItem key={img.src}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-sm">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-12 text-center">
            <Reveal>
              <Link
                href="/about/quality-standards"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-fresh-green-deep transition-colors hover:text-fresh-green"
              >
                See our quality standards
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Sourced with a documented cold chain"
        subtitle="Ask us about sourcing detail for any category, live or upcoming."
      />
    </>
  );
}
