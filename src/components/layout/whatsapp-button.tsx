"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/content/site";

/**
 * Sitewide click-to-chat WhatsApp button (expected B2B contact channel for
 * Dubai/GCC buyers). Fixed bottom-right, above the back-to-top control.
 * A single gentle attention pulse; disabled under prefers-reduced-motion (§19).
 * Number is a placeholder pending the client (§22 / PLACEHOLDERS.md).
 */
export function WhatsAppButton() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={`https://wa.me/${siteConfig.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Maple Fresh Foods on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      initial={reduceMotion ? undefined : { scale: 0, opacity: 0 }}
      animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
    >
      {!reduceMotion && (
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-[ping_1s_ease-in-out_3]" />
      )}
      <FaWhatsapp className="relative h-7 w-7" aria-hidden />
    </motion.a>
  );
}
