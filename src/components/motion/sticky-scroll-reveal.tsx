"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/content/types";

gsap.registerPlugin(ScrollTrigger);

export type StickyScrollStep = {
  title: string;
  body: string;
};

/**
 * §14.5 — Sticky Scroll Reveal.
 * Pins a facility/product image while accompanying text steps scroll
 * alongside it, highlighting the active step. Primary treatment for
 * Businesses → Our Farms (§9.2) — the differentiator page — and reused for
 * Our Story's timeline (§9.1).
 *
 * GSAP ScrollTrigger pins the media column; each step gets its own
 * ScrollTrigger toggling the active index (react-best-practices: discrete,
 * infrequent state changes are fine with useState, unlike per-frame scroll
 * position). Falls back to a plain stacked layout under
 * prefers-reduced-motion (§19) and collapses to non-sticky stacked layout
 * on mobile (§18) via CSS.
 */
export function StickyScrollReveal({
  steps,
  images,
  className,
}: {
  steps: StickyScrollStep[];
  images: ImageAsset[];
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const stepEls = gsap.utils.toArray<HTMLElement>(".sticky-step");

      const pinTrigger = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top+=80",
        end: "bottom bottom",
        pin: ".sticky-media",
        pinSpacing: false,
      });

      const stepTriggers = stepEls.map((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(i),
          onEnterBack: () => setActiveIndex(i),
        })
      );

      return () => {
        pinTrigger.kill();
        stepTriggers.forEach((t) => t.kill());
      };
    }, wrapperRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  const activeImage = images[activeIndex] ?? images[0];

  if (reduceMotion) {
    return (
      <div className={cn("space-y-10", className)}>
        {steps.map((step, i) => (
          <div key={step.title} className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card">
              <Image
                src={(images[i] ?? images[0]).src}
                alt={(images[i] ?? images[0]).alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <h3 className="font-display text-xl font-semibold text-ink">
              {step.title}
            </h3>
            <p className="text-ink-soft">{step.body}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className={cn("grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16", className)}
    >
      <div className="hidden md:block">
        <div className="sticky-media relative aspect-[4/5] w-full overflow-hidden rounded-card shadow-xl">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: i === activeIndex ? 1 : 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image src={img.src} alt={img.alt} fill sizes="50vw" className="object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
      {/* Mobile: static, non-pinned image (§18) */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-xl md:hidden">
        <Image src={activeImage.src} alt={activeImage.alt} fill sizes="100vw" className="object-cover" />
      </div>

      <div className="space-y-24 md:py-24">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className={cn(
              "sticky-step space-y-3 transition-opacity duration-300",
              "md:opacity-100",
              i === activeIndex ? "opacity-100" : "opacity-60 md:opacity-40"
            )}
          >
            <span className="font-display text-sm font-semibold text-fresh-green-deep">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-2xl font-semibold text-ink">
              {step.title}
            </h3>
            <p className="max-w-[45ch] text-ink-soft">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
