import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { ourFarms } from "@/content/businesses";

/**
 * §8.8 Our Farms — the warm/cinematic centerpiece of the homepage journey.
 * A drenched deep-green provenance band: full-bleed dairy-farm photography with
 * scroll parallax, a cinematic green wash for legibility and mood, film grain,
 * and an overlaid provenance message. Voice stays trust-led; the treatment goes
 * cinematic (brand register permits art direction per section).
 */
export function OurFarmsTeaserSection() {
  return (
    <section className="relative isolate overflow-hidden bg-fresh-green-darker text-paper">
      {/* Full-bleed farm imagery with scroll parallax */}
      <ParallaxImage
        image={ourFarms.heroImage}
        className="absolute inset-0 -z-10"
        sizes="100vw"
        strength={12}
      />
      {/* Deep-green cinematic wash — strong on the left for text legibility */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-fresh-green-darker via-fresh-green-darker/85 to-fresh-green-darker/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-fresh-green-darker via-transparent to-fresh-green-darker/50" />
      {/* Film grain for editorial texture */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-overlay"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />

      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal className="max-w-xl" direction="left">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright">
            <span className="h-3 w-0.5 rounded bg-gold" aria-hidden />
            Our farms
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            See where it starts.
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-paper/80">
            Our supply begins in the shed, not the spreadsheet — layer houses, dairy sheds,
            paddocks, and packhouses. It&apos;s the network behind every pallet, and the reason
            we can promise a delivery date and mean it.
          </p>
          <Link
            href="/businesses/our-farms"
            className="group mt-8 inline-flex items-center gap-2 border-b-2 border-gold pb-1 text-base font-semibold text-paper transition-colors hover:text-gold-bright"
          >
            Visit our farms
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
