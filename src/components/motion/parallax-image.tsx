"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked parallax image. The image sits slightly larger than its frame
 * and drifts vertically as the section passes through the viewport — a
 * restrained, premium "alive" motion. Scroll-linked (event-driven via
 * `useScroll`) so it runs reliably on this Next/Turbopack stack, unlike
 * time-based tweens (see PLACEHOLDERS.md). Under prefers-reduced-motion the
 * image is static and unscaled.
 */
export function ParallaxImage({
  image,
  className,
  imageClassName,
  strength = 12,
  priority = false,
  sizes = "100vw",
}: {
  image: ImageAsset;
  className?: string;
  imageClassName?: string;
  /** Vertical parallax travel as a percentage of frame height, each direction. */
  strength?: number;
  priority?: boolean;
  sizes?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div className="absolute inset-0" style={reduceMotion ? undefined : { y }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", !reduceMotion && "scale-[1.3]", imageClassName)}
        />
      </motion.div>
    </div>
  );
}
