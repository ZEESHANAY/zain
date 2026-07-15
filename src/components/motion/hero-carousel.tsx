"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/content/types";

export interface HeroCarouselSlide {
  image: ImageAsset;
  eyebrow?: string;
  /** Per-slide overrides — fall back to the carousel-level title/subtitle/cta when omitted. */
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

interface HeroCarouselProps {
  slides: HeroCarouselSlide[];
  /** Fallback text used by any slide that doesn't set its own title/subtitle/cta. */
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** ms between auto-advances. Auto-play is skipped entirely under prefers-reduced-motion. */
  intervalMs?: number;
  contactHref?: string;
  contactLabel?: string;
  /** Optional badge (e.g. a logo) overlapping the top-left corner of the hero. */
  logoSlot?: React.ReactNode;
  className?: string;
}

/**
 * Auto-playing full-bleed hero carousel: crossfading background slides, a
 * left-aligned text block, manual prev/next arrows, dash pagination, and an
 * optional sticky "Contact" tab on the right edge.
 *
 * Slide transitions are plain CSS opacity transitions driven by React state
 * (not a Framer time-based tween) — this project's own notes (PLACEHOLDERS.md)
 * found time-based Framer tweens unreliable on this Next/Turbopack stack, so
 * CSS transitions are the safe default for anything that must reliably move.
 * The global prefers-reduced-motion rule (globals.css) collapses the
 * transition to near-instant automatically; auto-play itself is additionally
 * disabled outright under reduced motion so content never changes on its own.
 */
export function HeroCarousel({
  slides,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  intervalMs = 5000,
  contactHref = "/contact",
  contactLabel = "Contact us",
  logoSlot,
  className,
}: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      setActive(((index % slides.length) + slides.length) % slides.length);
    },
    [slides.length],
  );

  const goToAndResetTimer = useCallback(
    (index: number) => {
      goTo(index);
      if (timerRef.current) clearInterval(timerRef.current);
      if (!reduceMotion && !paused) {
        timerRef.current = setInterval(() => setActive((i) => (i + 1) % slides.length), intervalMs);
      }
    },
    [goTo, intervalMs, paused, reduceMotion, slides.length],
  );

  useEffect(() => {
    if (reduceMotion || paused || slides.length <= 1) return;
    timerRef.current = setInterval(() => setActive((i) => (i + 1) % slides.length), intervalMs);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [intervalMs, paused, reduceMotion, slides.length]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") goToAndResetTimer(active - 1);
    if (event.key === "ArrowRight") goToAndResetTimer(active + 1);
  }

  const current = slides[active];
  const resolvedTitle = current.title ?? title;
  const resolvedSubtitle = current.subtitle ?? subtitle;
  const resolvedCtaLabel = current.ctaLabel ?? ctaLabel;
  const resolvedCtaHref = current.ctaHref ?? ctaHref;

  return (
    <section
      className={cn("relative w-full overflow-hidden bg-fresh-green-darker text-white", className)}
      aria-roledescription="carousel"
      aria-label={resolvedTitle}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative min-h-[70vh] w-full md:min-h-[80vh]">
        {slides.map((slide, i) => (
          <div
            key={slide.image.src}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              i === active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
            aria-hidden={i !== active}
          >
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}

        {/* Dark gradient — strong under the text block, fading toward the image */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {logoSlot && (
          <div className="absolute left-6 top-0 z-30 -translate-y-1/2 md:left-10">{logoSlot}</div>
        )}

        {/* Text block */}
        <div className="relative z-20 flex h-full min-h-[70vh] items-center px-6 md:min-h-[80vh] md:px-12">
          <div className="max-w-xl">
            {current.eyebrow && (
              <span className="mb-4 inline-block rounded-pill bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur">
                {current.eyebrow}
              </span>
            )}
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">{resolvedTitle}</h2>
            {resolvedSubtitle && <p className="mt-4 max-w-[48ch] text-white/80 md:text-lg">{resolvedSubtitle}</p>}
            {resolvedCtaLabel && resolvedCtaHref && (
              <Link
                href={resolvedCtaHref}
                className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-gold-bright transition-colors hover:text-gold-tint"
              >
                {resolvedCtaLabel}
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            )}
          </div>
        </div>

        {/* Prev / next arrows */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goToAndResetTimer(active - 1)}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-white/20 active:scale-95 md:left-6"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => goToAndResetTimer(active + 1)}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-white/20 active:scale-95 md:right-6"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>
          </>
        )}

        {/* Dash pagination */}
        {slides.length > 1 && (
          <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.image.src}
                type="button"
                onClick={() => goToAndResetTimer(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  "h-1.5 rounded-pill transition-[width,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  i === active ? "w-8 bg-gold" : "w-4 bg-white/40 hover:bg-white/60",
                )}
              />
            ))}
          </div>
        )}

        {/* Sticky vertical "Contact us" tab on the right edge, scoped to the hero */}
        <Link
          href={contactHref}
          className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-l-lg bg-gold px-2 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink shadow-lg transition-transform hover:-translate-x-1"
          style={{ writingMode: "vertical-rl" }}
        >
          {contactLabel}
        </Link>
      </div>
    </section>
  );
}
