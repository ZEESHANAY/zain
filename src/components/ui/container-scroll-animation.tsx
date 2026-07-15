"use client";

import React, { useRef } from "react";
import {
  useScroll,
  useTransform,
  motion,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Aceternity-style ContainerScroll — shadcn/ui-compatible, full-bleed
 * showcase variant. Used by scroll-showcase-section's dark-red
 * "Global reach" moment (fixed h-[60rem]/h-[80rem] card chrome).
 *
 * Drop this in /components/ui and import via:
 *   import { ContainerScroll } from "@/components/ui/container-scroll-animation";
 *
 * Differences from the original aceternity version:
 * - Uses `motion/react` (project standard) instead of `framer-motion`
 * - Respects `prefers-reduced-motion` via useReducedMotion()
 * - Accepts brand-aligned className overrides
 * - Card props are strictly typed (no `any`)
 */

/* ─── ContainerScroll ─────────────────────────────────────────────────── */

export const ContainerScroll = ({
  titleComponent,
  children,
  className,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: containerRef });

  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const scaleDimensions = () => (isMobile ? [0.7, 0.9] : [1.05, 1]);

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex h-[60rem] items-center justify-center p-2 md:h-[80rem] md:p-20",
        className
      )}
    >
      <div
        className="relative w-full py-10 md:py-40"
        style={{ perspective: "1000px" }}
      >
        <ScrollHeader
          translate={translate}
          titleComponent={titleComponent}
          reduceMotion={reduceMotion ?? false}
        />
        <ScrollCard
          rotate={rotate}
          translate={translate}
          scale={scale}
          reduceMotion={reduceMotion ?? false}
        >
          {children}
        </ScrollCard>
      </div>
    </div>
  );
};

/* ─── Header ──────────────────────────────────────────────────────────── */

export const ScrollHeader = ({
  translate,
  titleComponent,
  reduceMotion,
}: {
  translate: MotionValue<number>;
  titleComponent: string | React.ReactNode;
  reduceMotion?: boolean;
}) => {
  if (reduceMotion) {
    return (
      <div className="div mx-auto max-w-5xl text-center">{titleComponent}</div>
    );
  }
  return (
    <motion.div
      style={{ translateY: translate }}
      className="div mx-auto max-w-5xl text-center"
    >
      {titleComponent}
    </motion.div>
  );
};

/* ─── Card ────────────────────────────────────────────────────────────── */

export const ScrollCard = ({
  rotate,
  scale,
  translate,
  reduceMotion,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  reduceMotion?: boolean;
  children: React.ReactNode;
}) => {
  const cardClass =
    "-mt-12 mx-auto h-[30rem] w-full max-w-5xl rounded-[30px] border-4 border-[#6C6C6C] bg-[#222222] p-2 shadow-2xl md:h-[40rem] md:p-6";

  const innerClass =
    "h-full w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-zinc-900 md:rounded-2xl md:p-4";

  const boxShadow =
    "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003";

  if (reduceMotion) {
    return (
      <div className={cardClass} style={{ boxShadow }}>
        <div className={innerClass}>{children}</div>
      </div>
    );
  }

  return (
    <motion.div
      style={{ rotateX: rotate, scale, translateY: translate, boxShadow }}
      className={cardClass}
    >
      <div className={innerClass}>{children}</div>
    </motion.div>
  );
};
