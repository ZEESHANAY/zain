import { Reveal } from "@/components/motion/reveal";
import { Hero3DImage } from "@/components/motion/hero-3d-image";
import { AnimatedBackground } from "@/components/motion/animated-background";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Shared interior-page hero banner. Every interior hero gets:
 *  - an animated organic background (drifting brand-colour blobs), and
 *  - a live 3D mouse-tilt hero image with a 3D entrance (Hero3DImage),
 * so the §14 3D/motion language is present on every page, not just the
 * homepage. One hero-scale motion moment per view (§17.1); all motion is
 * reduced-motion aware (§19).
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: ImageAsset;
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden">
      <AnimatedBackground />
      <div
        className={cn(
          "relative mx-auto max-w-4xl px-6 pt-16 text-center",
          compact ? "pb-8" : "pb-12",
        )}
      >
        <Reveal>
          {eyebrow && (
            <span className="mb-4 inline-block rounded-pill bg-fresh-green-tint px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-fresh-green-deep">
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-[54ch] text-ink-soft md:text-lg">{subtitle}</p>
          )}
        </Reveal>
      </div>

      {image && (
        <div className="relative mx-auto max-w-6xl px-6 pb-16">
          <Hero3DImage image={image} />
        </div>
      )}
    </section>
  );
}
