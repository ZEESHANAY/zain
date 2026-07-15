"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useScrollCollapse } from "./use-scroll-collapse";

export function BackToTop() {
  const visible = useScrollCollapse(600);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          aria-label="Back to top"
          className="fixed bottom-24 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-fresh-green text-white shadow-lg transition-colors hover:bg-fresh-green-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green focus-visible:ring-offset-2"
        >
          <ArrowUp className="h-5 w-5" strokeWidth={1.75} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
