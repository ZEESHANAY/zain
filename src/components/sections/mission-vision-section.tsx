import { Reveal } from "@/components/motion/reveal";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { fadeScaleIn } from "@/lib/animation-variants";
import { flickr } from "@/content/images";

/** Homepage Mission & Vision — same copy as /about/mission-vision, surfaced on the homepage. */
export function MissionVisionSection() {
  return (
    <section className="bg-fresh-green-tint">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <Reveal variants={fadeScaleIn} direction="left">
          <ParallaxImage
            image={{
              src: flickr("eggs,farm,fresh", 125, 900, 1125),
              alt: "Maple Fresh Foods sourcing",
              isPlaceholder: true,
            }}
            className="aspect-[4/5] rounded-card shadow-xl"
            sizes="(max-width: 768px) 100vw, 50vw"
            strength={8}
          />
        </Reveal>
        <div className="space-y-12">
          <Reveal delay={0.05} direction="right">
            <h2 className="font-display text-2xl font-bold text-fresh-green-deep md:text-3xl">
              Our mission
            </h2>
            <p className="mt-4 max-w-[46ch] text-ink-soft">
              Bring Canadian food-safety standards to Dubai and the GCC, one category at a
              time, starting with eggs and scaling into dairy, grains, and produce under one
              accountable brand.
            </p>
          </Reveal>
          <Reveal delay={0.15} direction="right">
            <h2 className="font-display text-2xl font-bold text-fresh-green-deep md:text-3xl">
              Our vision
            </h2>
            <p className="mt-4 max-w-[46ch] text-ink-soft">
              To be the Canadian-owned supplier GCC importers default to when provenance and
              cold-chain documentation matter as much as price.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
