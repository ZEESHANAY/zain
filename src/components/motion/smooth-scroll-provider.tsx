"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide smooth (inertia) scroll via Lenis.
 *
 * Not classic Locomotive Scroll: that library virtualizes the whole page
 * scroll (a transformed `data-scroll-container`), which would require
 * retargeting every existing scroll-linked effect — the Framer
 * `useScroll`/`useTransform` hero tilt (`container-scroll-animation.tsx`,
 * both variants) and GSAP `ScrollTrigger` pin (`sticky-scroll-reveal.tsx`) —
 * to a custom scroller via `ScrollTrigger.scrollerProxy()`. Lenis (the same
 * author's modern successor) smooths the *native* scroll position instead of
 * virtualizing it, so `window.scrollY` and native scroll events stay valid
 * for everything already built here.
 *
 * Synced to GSAP's ticker so ScrollTrigger stays accurate while Lenis is
 * interpolating scroll position (documented Lenis + ScrollTrigger pattern).
 * Skipped entirely under prefers-reduced-motion — reduced motion means
 * native/instant scroll, not smoothed scroll.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
    });

    lenis.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      lenis.raf(time * 1000);
    }
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return <>{children}</>;
}
