"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

/**
 * Tracks whether the page has scrolled past `threshold`, for the utility
 * bar collapse and sticky-nav condense (§8.1/§8.2/§17.2). Uses Motion's
 * useScroll/useMotionValueEvent rather than a raw
 * window.addEventListener("scroll", ...) — see react-best-practices
 * rerender-derived-state: only calls setState when the boolean actually
 * flips, not on every scroll pixel.
 */
export function useScrollCollapse(threshold: number) {
  const { scrollY } = useScroll();
  const [collapsed, setCollapsed] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > threshold;
    setCollapsed((prev) => (prev === next ? prev : next));
  });

  return collapsed;
}
