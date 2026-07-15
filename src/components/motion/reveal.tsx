"use client";

import { useEffect, useRef, useState } from "react";
import type { Variants } from "motion/react";
import { useReducedMotion } from "motion/react";
import { fadeScaleIn } from "@/lib/animation-variants";
import { cn } from "@/lib/utils";

/**
 * Scroll-reveal + stagger (§17.2 "enters viewport" pattern) for every content
 * block that isn't a named §14 component.
 *
 * Implemented with a one-shot IntersectionObserver toggling CSS transition
 * classes (see globals.css) rather than Framer's whileInView, because
 * time-based Framer tweens don't run reliably in this Next/Turbopack/React 19
 * stack — the CSS path is guaranteed to animate. transform/opacity only
 * (§17.1); prefers-reduced-motion renders content immediately visible (§19).
 */
function useInViewOnce(amount = 0.2) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold: amount, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [amount]);

  return { ref, inView };
}

export function Reveal({
  children,
  className,
  variants,
  delay = 0,
  direction,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** Passing fadeScaleIn switches the entrance to a scale-in. */
  variants?: Variants;
  delay?: number;
  /** 'left' or 'right' for horizontal slide-in reveals */
  direction?: "left" | "right";
  as?: "div" | "section" | "li";
}) {
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInViewOnce(0.2);

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const isScale = variants === fadeScaleIn;
  return (
    <Tag
      ref={ref as never}
      className={cn(
        "reveal-init",
        isScale && "reveal-scale",
        direction === "left" && "reveal-left",
        direction === "right" && "reveal-right",
        inView && "reveal-in",
        className,
      )}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  );
}

export function StaggerGroup({
  children,
  className,
  stagger = 0.06,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul";
}) {
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInViewOnce(0.12);

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag
      ref={ref as never}
      className={cn("stagger-init", inView && "reveal-in", className)}
      style={{ ["--stg" as string]: `${stagger}s` }}
    >
      {children}
    </Tag>
  );
}

/**
 * Direct child of StaggerGroup — the stagger CSS targets `.stagger-init > *`,
 * so this is a plain element; no per-item motion wiring needed.
 */
export function StaggerItem({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  return <Tag className={className}>{children}</Tag>;
}
