import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { fadeScaleIn } from "@/lib/animation-variants";
import { flickr } from "@/content/images";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description: "Maple Fresh Foods' mission and vision as a Canadian-owned food export house.",
};

export default function MissionVisionPage() {
  return (
    <>
      <PageHero title="Mission & vision" compact />

      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-16">
          <div className="space-y-12">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-ink">Mission</h2>
              <p className="mt-4 max-w-[46ch] text-ink-soft">
                Bring Canadian food-safety standards to Dubai and the GCC, one category at a
                time, starting with eggs and scaling into dairy, grains, and produce under one
                accountable brand.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-2xl font-bold text-ink">Vision</h2>
              <p className="mt-4 max-w-[46ch] text-ink-soft">
                To be the Canadian-owned supplier GCC importers default to when provenance and
                cold-chain documentation matter as much as price.
              </p>
            </Reveal>
          </div>
          <Reveal variants={fadeScaleIn} delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-xl">
              <Image
                src={flickr("eggs,farm,fresh", 125, 900, 1125)}
                alt="Maple Fresh Foods sourcing"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
