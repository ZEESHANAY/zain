"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Leaf, Globe, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { flickr } from "@/content/images";
import Link from "next/link";

/* ─── Floating badge data ─────────────────────────────────────────────── */
const BADGES = [
  {
    icon: Leaf,
    label: "Farm-Fresh Quality",
    sub: "Grade A Certified",
    x: "-left-6 top-12",
    delay: 0.2,
    color: "bg-fresh-green/95 text-paper",
    border: "border-fresh-green-bright/40",
  },
  {
    icon: Globe,
    label: "Exported to GCC",
    sub: "Dubai & Beyond",
    x: "-right-6 top-20",
    delay: 0.4,
    color: "bg-earth/95 text-gold-tint",
    border: "border-gold/30",
  },
  {
    icon: ShieldCheck,
    label: "Canadian Certified",
    sub: "CFIA Approved",
    x: "-left-4 bottom-16",
    delay: 0.6,
    color: "bg-maple-red/90 text-paper",
    border: "border-maple-red-deep/40",
  },
  {
    icon: TrendingUp,
    label: "Growing Fast",
    sub: "3 New Markets in 2025",
    x: "-right-4 bottom-12",
    delay: 0.8,
    color: "bg-gold/95 text-ink",
    border: "border-gold-bright/40",
  },
] as const;

/* ─── Stat pills ──────────────────────────────────────────────────────── */
const STATS = [
  { value: "100M+", label: "Eggs exported" },
  { value: "6", label: "GCC markets" },
  { value: "Grade A", label: "Only standard" },
] as const;

/* ─── Component ───────────────────────────────────────────────────────── */

/**
 * HeroScrollShowcase — a full-bleed section demonstrating the
 * ContainerScroll (Aceternity) 3D perspective tilt with brand styling.
 *
 * Design system: deep brand-red backdrop, warm ivory type, harvest-orange
 * accents, matching the logo's red/orange identity.
 * Layered parallax badges float around the image card.
 * Stats strip is static (no animation) — precedes the scroll trigger zone.
 */
export function HeroScrollShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-[var(--color-maple-red-darker)]"
      aria-labelledby="scroll-showcase-heading"
    >
      {/* ── Decorative ambient blobs ────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Orange shimmer top-right */}
        <div className="blob-drift-1 absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-[var(--color-gold)]/10 blur-[120px]" />
        {/* Bright-red glow bottom-left */}
        <div className="blob-drift-2 absolute -bottom-40 -left-24 h-[480px] w-[480px] rounded-full bg-[var(--color-maple-red-bright)]/15 blur-[100px]" />
        {/* Deep red accent mid */}
        <div className="blob-drift-3 absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[var(--color-maple-red)]/10 blur-[90px]" />

        {/* Subtle grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* ── Stats strip (above scroll trigger) — static, no animation ── */}
      <div
        className="relative z-10 mx-auto flex max-w-3xl justify-center gap-8 px-6 pt-16 md:pt-20"
        aria-label="Key statistics"
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
            <span className="font-display text-2xl font-bold text-[var(--color-gold-bright)] md:text-3xl">
              {stat.value}
            </span>
            <span className="text-xs font-medium uppercase tracking-widest text-[var(--color-paper)]/60">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Divider line ─────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto mt-8 max-w-xs border-t border-[var(--color-paper)]/10" />

      {/* ── ContainerScroll 3-D perspective section ───────────────── */}
      <ContainerScroll
        titleComponent={
          <TitleBlock reduceMotion={reduceMotion ?? false} />
        }
      >
        {/* ── Inner card content ─────────────────────────────────── */}
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          {/* Hero photograph */}
          <Image
            src={flickr("eggs,canada,farm,fresh", 42, 1600, 900)}
            alt="Graded Canadian table eggs ready for export to Dubai and the GCC"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center"
            priority={false}
          />

          {/* Dark gradient overlay for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/80 via-[var(--color-ink)]/20 to-transparent" />

          {/* Bottom caption */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6"
          >
            <p className="text-sm font-medium text-[var(--color-paper)]/90 md:text-base">
              Maple Fresh Foods — Canada&apos;s premium egg export partner to the Gulf
            </p>
            <p className="mt-1 text-xs text-[var(--color-paper)]/55">
              Grade A • CFIA Certified • Trusted by retailers across the UAE, KSA &amp; Kuwait
            </p>
          </motion.div>

          {/* Floating info badges */}
          {BADGES.map((badge) => (
            <FloatingBadge key={badge.label} badge={badge} reduceMotion={reduceMotion ?? false} />
          ))}
        </div>
      </ContainerScroll>

      {/* ── CTA strip below scroll section ───────────────────────── */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex justify-center pb-20 pt-0"
      >
        <Link
          href="/products"
          className="group inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-7 py-3.5 text-sm font-semibold text-[var(--color-gold-bright)] backdrop-blur-sm transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[var(--color-gold)]/60 hover:bg-[var(--color-gold)]/20 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
        >
          Explore our products
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={2}
          />
        </Link>
      </motion.div>
    </section>
  );
}

/* ─── Title block ─────────────────────────────────────────────────────── */

function TitleBlock({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    // Left-aligned, not centered: the Hero directly above this section is
    // already a centered-headline-over-tilting-image composition — repeating
    // that exact layout family back-to-back reads as templated (anti-slop
    // Section-Layout-Repetition rule). This asymmetric block gives the
    // "Global reach" moment its own visual identity.
    <div className="relative z-10 max-w-xl px-6 text-left md:pl-4">
      {/* Eyebrow */}
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/25 bg-[var(--color-gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-bright)]"
      >
        <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
        From Canadian farms to Gulf tables
      </motion.p>

      {/* Headline */}
      <motion.h2
        id="scroll-showcase-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[var(--color-paper)] md:text-6xl lg:text-7xl"
      >
        Premium eggs.{" "}
        <span className="text-[var(--color-gold-bright)]">Global reach.</span>
      </motion.h2>

      {/* Body */}
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mt-5 max-w-[48ch] text-base leading-relaxed text-[var(--color-paper)]/65 md:text-lg"
      >
        Maple Fresh Foods supplies Grade-A Canadian table eggs to Dubai and the
        GCC — with dairy, grains, and produce on the horizon.
      </motion.p>
    </div>
  );
}

/* ─── Floating badge ──────────────────────────────────────────────────── */

type BadgeData = (typeof BADGES)[number];

function FloatingBadge({
  badge,
  reduceMotion,
}: {
  badge: BadgeData;
  reduceMotion: boolean;
}) {
  const Icon = badge.icon;

  const floatVariants: import("motion/react").Variants = {
    initial: { opacity: 0, scale: 0.8, y: 10 },
    animate: {
      opacity: 1,
      scale: 1,
      y: [0, -6, 0] as number[],
      transition: {
        opacity: { delay: badge.delay, duration: 0.4 },
        scale: { delay: badge.delay, duration: 0.4 },
        y: {
          delay: badge.delay + 0.4,
          duration: 3.5,
          repeat: Infinity,
          repeatType: "reverse" as const,
          ease: "easeInOut",
        },
      },
    },
  };

  if (reduceMotion) {
    return (
      <div
        className={`absolute ${badge.x} hidden items-center gap-2.5 rounded-xl border ${badge.border} ${badge.color} px-3 py-2 shadow-lg backdrop-blur-md md:flex`}
      >
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <p className="text-xs font-semibold leading-tight">{badge.label}</p>
          <p className="text-[10px] opacity-70">{badge.sub}</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={floatVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className={`absolute ${badge.x} hidden items-center gap-2.5 rounded-xl border ${badge.border} ${badge.color} px-3 py-2 shadow-lg backdrop-blur-md md:flex`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        <p className="text-xs font-semibold leading-tight">{badge.label}</p>
        <p className="text-[10px] opacity-70">{badge.sub}</p>
      </div>
    </motion.div>
  );
}
