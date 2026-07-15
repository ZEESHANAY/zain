import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { MapleLeafBadge } from "@/components/layout/maple-leaf-badge";

/**
 * §8.12 CTA banner — the climactic action moment, reused pre-footer across pages.
 * A warm harvest-gold band: it changes color decisively from the surrounding
 * white content sections *and* the dark footer below, so it reads as its own
 * clearly separated section. Dark ink + a deep-green button keep the drenched
 * gold premium rather than loud.
 */
export function CtaBanner({
  title = "Partner with a Canadian-owned food house",
  subtitle = "Request a quote for table eggs today, or reach out about upcoming dairy, grains, and produce.",
  ctaLabel = "Request a Quote",
  ctaHref = "/contact?type=quote",
}: {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-gold-bright to-gold text-fresh-green-darker">
      {/* Soft warm depth + subtle grain so the flat gold reads as a lit surface */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.22),_transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-multiply"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />

      <div className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <span aria-hidden className="mx-auto mb-7 flex h-12 w-12 items-center justify-center">
            <MapleLeafBadge className="h-10 w-10 text-fresh-green-darker" />
          </span>
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-lg leading-relaxed text-fresh-green-darker/75">
            {subtitle}
          </p>
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="h-14 bg-fresh-green-darker px-9 text-base text-paper hover:bg-fresh-green-deep"
            >
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
