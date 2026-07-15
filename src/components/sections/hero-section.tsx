"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface HeroSlide {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

/**
 * Real client photography (see public/images/hero). Each slide carries its own
 * headline, subheading, and CTA so the message changes with the image — the
 * first slide is the brand overview, the rest tell each category's story.
 */
const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero/poultry-barn.jpg",
    alt: "Poultry barn at a Maple Fresh sourcing partner",
    eyebrow: "Canadian-owned · Exporting to the GCC",
    title: "Canada's premium agricultural export partner to the Gulf.",
    subtitle: "Supplying Grade A table eggs, dairy, and fresh produce directly to GCC tables.",
    ctaLabel: "Explore Products",
    ctaHref: "/products",
  },
  {
    src: "/images/hero/egg-trays.jpg",
    alt: "Grade A eggs trayed at the packhouse",
    eyebrow: "Table Eggs · Our founding category",
    title: "Grade A table eggs, graded and export-ready.",
    subtitle: "Forty million eggs a year — candled and cold-chained from the Canadian layer house to Jebel Ali.",
    ctaLabel: "Explore eggs",
    ctaHref: "/businesses/eggs",
  },
  {
    src: "/images/hero/dairy-cows.jpg",
    alt: "Dairy cows grazing at a Canadian sourcing partner",
    eyebrow: "Dairy · Cold chain intact",
    title: "Fresh milk and ghee, under one Canadian standard.",
    subtitle: "Sourced from licensed Canadian dairy farms and held to the same discipline as our founding egg business.",
    ctaLabel: "Explore dairy",
    ctaHref: "/businesses/dairy",
  },
  {
    src: "/images/hero/wheat-field.jpg",
    alt: "Wheat field ready for harvest",
    eyebrow: "Grains · By the container",
    title: "Canadian wheat and rice, milled to your spec.",
    subtitle: "Premium grain from audited mills, packed and documented shipment-by-shipment for GCC import.",
    ctaLabel: "Explore grains",
    ctaHref: "/businesses/grains",
  },
  {
    src: "/images/hero/produce-market.jpg",
    alt: "Fresh fruit and vegetables graded and crated",
    eyebrow: "Produce · Picked to a schedule",
    title: "Fresh produce, moved on a produce-grade cold chain.",
    subtitle: "Seasonal fruit and vegetables, graded at source and delivered to a calendar — not a maybe.",
    ctaLabel: "Explore produce",
    ctaHref: "/businesses/produce",
  },
];

const AUTOPLAY_MS = 5000;

/**
 * Full-screen 2D auto-playing hero slider (§8.3). Background photos crossfade
 * via CSS opacity transitions; the headline block does a one-time fade-up
 * stagger on mount; the active pagination dash animates a linear progress fill
 * synced to the autoplay interval. All motion is CSS-driven (reliable in this
 * Next/Turbopack/React 19 stack — see PLACEHOLDERS.md) and freezes under
 * prefers-reduced-motion, where autoplay is additionally disabled so the slide
 * never changes on its own.
 */
export function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const count = HERO_SLIDES.length;

  const goToAndReset = useCallback(
    (index: number) => {
      setActive(((index % count) + count) % count);
      if (timerRef.current) clearInterval(timerRef.current);
      if (!reduceMotion && !paused) {
        timerRef.current = setInterval(() => setActive((i) => (i + 1) % count), AUTOPLAY_MS);
      }
    },
    [count, paused, reduceMotion],
  );

  useEffect(() => {
    if (reduceMotion || paused) return;
    timerRef.current = setInterval(() => setActive((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [count, paused, reduceMotion]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") goToAndReset(active - 1);
    if (event.key === "ArrowRight") goToAndReset(active + 1);
  }

  const current = HERO_SLIDES[active];

  return (
    <section
      className="relative w-full overflow-hidden bg-fresh-green-darker text-white"
      aria-roledescription="carousel"
      aria-label="Maple Fresh Foods — what we supply"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative min-h-[100svh] w-full">
        {/* Crossfading background slides */}
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className={cn(
              "absolute inset-0 transition-opacity duration-[900ms] ease-out",
              i === active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
            aria-hidden={i !== active}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}

        {/* Dark gradient — heavy on the left so the white text stays legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

        {/* MAPLE / FRESH brand tab dropping from the top-left edge */}
        <Link
          href="/"
          aria-label="Maple Fresh Foods — home"
          className="absolute left-6 top-[140px] z-30 flex flex-col items-center rounded-xl bg-paper px-5 pb-4 pt-5 text-center shadow-2xl transition-transform hover:translate-y-1 md:left-12"
        >
          <span className="font-display text-2xl font-extrabold leading-none tracking-tight text-maple-red md:text-3xl">
            MAPLE
          </span>
          <span className="mt-1 text-xs font-bold uppercase tracking-[0.32em] text-fresh-green-deep md:text-sm">
            FRESH
          </span>
        </Link>

        {/* Text block — left-aligned, vertically centered. Keyed on the active
            index so the fade-up stagger re-runs each time the slide changes. */}
        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl items-center px-6 md:px-12">
          <div key={active} className="max-w-2xl py-28">
            <span
              className="hero-rise-item inline-block rounded-pill bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur"
              style={{ animationDelay: "0.05s" }}
            >
              {current.eyebrow}
            </span>
            <h1
              className="hero-rise-item mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-6xl"
              style={{ animationDelay: "0.15s" }}
            >
              {current.title}
            </h1>
            <p
              className="hero-rise-item mt-5 max-w-xl text-base text-white/75 md:text-lg"
              style={{ animationDelay: "0.25s" }}
            >
              {current.subtitle}
            </p>
            <div className="hero-rise-item mt-9" style={{ animationDelay: "0.35s" }}>
              <Link
                href={current.ctaHref}
                className="group inline-flex items-center gap-2 border-b-4 border-gold pb-1.5 text-base font-semibold text-white transition-colors hover:text-gold-bright"
              >
                {current.ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>

        {/* Prev / next arrows */}
        <button
          type="button"
          onClick={() => goToAndReset(active - 1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-black/40 active:scale-95 md:flex md:left-6"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => goToAndReset(active + 1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-black/40 active:scale-95 md:flex md:right-6"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2} />
        </button>

        {/* Progress-bar pagination */}
        <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-2.5">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goToAndReset(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              className="relative h-1 w-10 overflow-hidden rounded-pill bg-white/30 transition-colors hover:bg-white/50"
            >
              {/* Completed slides read as full; the active one animates its fill */}
              <span
                className={cn(
                  "absolute inset-y-0 left-0 rounded-pill bg-gold",
                  i < active ? "w-full" : "w-0",
                )}
              />
              {i === active && (
                <span
                  key={active}
                  className="hero-progress-fill absolute inset-y-0 left-0 w-full rounded-pill bg-gold"
                  style={{
                    animationDuration: `${AUTOPLAY_MS}ms`,
                    animationPlayState: paused || reduceMotion ? "paused" : "running",
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* "Partner with us" vertical tab pinned to the right edge */}
        <Link
          href="/contact"
          className="absolute right-0 top-1/2 z-30 hidden -translate-y-1/2 rounded-l-lg bg-gold px-2.5 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-ink shadow-lg transition-transform hover:-translate-x-1 md:block"
          style={{ writingMode: "vertical-rl" }}
        >
          Partner with us
        </Link>
      </div>
    </section>
  );
}
