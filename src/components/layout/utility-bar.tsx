"use client";

import { motion, useReducedMotion } from "motion/react";
import { Phone, Mail } from "lucide-react";
import { siteConfig } from "@/content/site";
import { useScrollCollapse } from "./use-scroll-collapse";

/** §8.1 utility bar. Slides up + fades out on scroll down (§17.2, 250ms). */
export function UtilityBar() {
  const collapsed = useScrollCollapse(40);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={false}
      animate={{
        height: collapsed ? 0 : "auto",
        opacity: collapsed ? 0 : 1,
      }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.25 }}
      className="hidden overflow-hidden border-b border-line bg-cream md:block"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-6 py-2 text-xs text-ink-soft">
        <a
          href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
          className="flex items-center gap-1.5 transition-colors hover:text-ink"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
          {siteConfig.phone}
        </a>
        <a
          href={`mailto:${siteConfig.email}`}
          className="flex items-center gap-1.5 transition-colors hover:text-ink"
        >
          <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
          {siteConfig.email}
        </a>
      </div>
    </motion.div>
  );
}
