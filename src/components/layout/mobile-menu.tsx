"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryNav } from "@/content/nav";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * §8.2 / §17.2 mobile menu. Panel slides in + backdrop fades (250-300ms).
 * Accordion-style expandable sections for nav items with children.
 */
export function MobileMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-ink/40 lg:hidden"
            onClick={() => onOpenChange(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-paper p-6 shadow-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1">
              {primaryNav.map((item) => (
                <div key={item.label} className="border-b border-line">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded((cur) => (cur === item.label ? null : item.label))
                        }
                        className="flex w-full items-center justify-between py-4 text-left font-display font-semibold text-ink"
                        aria-expanded={expanded === item.label}
                      >
                        {item.label}
                        <span
                          className={cn(
                            "text-ink-soft transition-transform duration-200",
                            expanded === item.label && "rotate-180"
                          )}
                        >
                          ⌄
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === item.label && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pb-3"
                          >
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => onOpenChange(false)}
                                  className="block rounded-md px-2 py-2 text-sm text-ink-soft transition-colors hover:bg-cream hover:text-ink"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => onOpenChange(false)}
                      className="block py-4 font-display font-semibold text-ink"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-6 space-y-4">
              <Button asChild className="w-full">
                <Link href="/contact?type=quote" onClick={() => onOpenChange(false)}>
                  Request a Quote
                </Link>
              </Button>
              <div className="space-y-1 text-sm text-ink-soft">
                <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="block">
                  {siteConfig.phone}
                </a>
                <a href={`mailto:${siteConfig.email}`} className="block">
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
