import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { fadeScaleIn } from "@/lib/animation-variants";
import { flickr } from "@/content/images";

/** §8.4 "Who We Are" — trust narrative leading with Canadian registration. */
export function WhoWeAreSection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-20 md:py-28">
        <Reveal direction="left">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
            Who we are
          </h2>
          <p className="mt-5 max-w-[52ch] text-ink-soft">
            Maple Fresh Foods is a Canadian-registered food export house, built to bring the
            same food-safety standard buyers expect from Canadian production into the Dubai
            and GCC market. We started with eggs. Dairy, grains, and produce follow under the
            same standard.
          </p>
          <Link
            href="/about/who-we-are"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fresh-green-deep transition-colors hover:text-fresh-green"
          >
            Read our full story
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </Reveal>
        <Reveal variants={fadeScaleIn} delay={0.1} direction="right">
          <ParallaxImage
            image={{
              src: flickr("hen,chicken", 102, 1200, 900),
              alt: "Free-range hens at a Maple Fresh sourcing partner",
              isPlaceholder: true,
            }}
            className="aspect-[4/3] rounded-card shadow-lg"
            sizes="(max-width: 768px) 100vw, 50vw"
            strength={8}
          />
        </Reveal>
      </div>
    </section>
  );
}
