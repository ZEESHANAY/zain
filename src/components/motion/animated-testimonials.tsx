"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/content/types";

/**
 * §14.4 — Animated Testimonials.
 * Built-in 3D image rotation between quotes rather than a flat crossfade.
 * Auto-rotates, pauses on hover/focus, fully keyboard-operable (§19) with
 * visible focus states. Quote length capped to 3 lines by design (taste
 * discipline). Renders nothing if there are no testimonials yet (§22 item
 * 6) — no invented quotes.
 */
export function AnimatedTestimonials({
  testimonials,
  className,
}: {
  testimonials: Testimonial[];
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % testimonials.length),
    [testimonials.length]
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length),
    [testimonials.length]
  );

  useEffect(() => {
    if (paused || reduceMotion || testimonials.length < 2) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [paused, reduceMotion, next, testimonials.length]);

  if (testimonials.length === 0) return null;

  const active = testimonials[index];

  return (
    <div
      className={cn("grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative mx-auto aspect-square w-full max-w-sm [perspective:1200px]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={active.id}
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, rotateY: 45, scale: 0.9 }
            }
            animate={
              reduceMotion ? { opacity: 1 } : { opacity: 1, rotateY: 0, scale: 1 }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, rotateY: -45, scale: 0.9 }
            }
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 overflow-hidden rounded-card shadow-xl"
            style={{ transformStyle: "preserve-3d" }}
          >
            <Image
              src={active.image.src}
              alt={active.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 384px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div>
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="font-display text-xl font-medium leading-snug text-ink md:text-2xl"
          >
            &ldquo;{active.quote}&rdquo;
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-6">
          <p className="font-medium text-ink">{active.name}</p>
          <p className="text-sm text-ink-soft">
            {active.role}, {active.company}
          </p>
        </div>

        {testimonials.length > 1 && (
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
