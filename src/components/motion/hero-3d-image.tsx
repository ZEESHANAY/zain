"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * 3D hero image (§14 spirit, applied to every interior page hero).
 *
 * Motion is layered so something is ALWAYS visibly moving:
 *  - CSS `hero-rise` entrance (un-tilts from a rotateX perspective on load)
 *    and `hero-float` continuous gentle float — CSS keyframes run reliably,
 *    independent of the JS frameloop, and freeze under prefers-reduced-motion.
 *  - Framer Motion live mouse-tilt on top (rotateX/rotateY from pointer, spring
 *    eased) with the image on a translateZ layer for real parallax depth.
 *
 * Touch devices get the CSS motion only; prefers-reduced-motion (§19) gets a
 * plain static image.
 */
export function Hero3DImage({
  image,
  className,
  priority = true,
}: {
  image: ImageAsset;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 140, damping: 18 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), spring);
  const glareBackground = useTransform(
    [px, py],
    (latest: number[]) =>
      `radial-gradient(circle at ${latest[0] * 100 + 50}% ${latest[1] * 100 + 50}%, rgba(255,255,255,0.28), transparent 55%)`,
  );

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleLeave() {
    px.set(0);
    py.set(0);
  }

  if (reduceMotion) {
    return (
      <div className={cn("relative aspect-[21/9] overflow-hidden rounded-card shadow-xl", className)}>
        <Image src={image.src} alt={image.alt} fill sizes="(max-width:1152px) 100vw, 1152px" priority={priority} className="object-cover" />
      </div>
    );
  }

  return (
    <div className={cn("[perspective:1400px]", className)}>
      {/* CSS entrance (un-tilt) — always runs */}
      <div className="hero-rise">
        {/* CSS continuous float — always runs */}
        <div className="hero-float">
          {/* Framer interactive mouse-tilt on top */}
          <motion.div
            ref={ref}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative aspect-[21/9] origin-center overflow-hidden rounded-card shadow-2xl will-change-transform"
          >
            <div style={{ transform: "translateZ(40px)" }} className="absolute inset-0">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width:1152px) 100vw, 1152px" priority={priority} className="object-cover" />
            </div>
            <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glareBackground }} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
