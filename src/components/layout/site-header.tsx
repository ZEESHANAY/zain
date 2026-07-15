"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { motion } from "motion/react";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "./logo";
import { UtilityBar } from "./utility-bar";
import { MobileMenu } from "./mobile-menu";
import { Button } from "@/components/ui/button";
import { primaryNav } from "@/content/nav";
import { useScrollCollapse } from "./use-scroll-collapse";
import { cn } from "@/lib/utils";

/**
 * §8.2 sticky nav. Condenses (background solidifies, height shrinks) on
 * scroll (§17.2, 300ms). Full §7 depth via Radix NavigationMenu (mega-menu
 * dropdowns, fade+slide-down, staggered child links, keyboard-operable).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const condensed = useScrollCollapse(24);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <UtilityBar />
      <motion.div
        animate={{
          paddingTop: condensed ? "0.625rem" : "1.125rem",
          paddingBottom: condensed ? "0.625rem" : "1.125rem",
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "border-b transition-colors duration-300",
          condensed
            ? "border-line bg-paper/95 backdrop-blur-sm shadow-sm"
            : "border-transparent bg-paper"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6">
          <Logo />

          <NavigationMenu.Root className="relative hidden lg:block">
            <NavigationMenu.List className="flex items-center gap-1">
              {primaryNav.map((item) => {
                const isActive = pathname.startsWith(
                  item.href.split("/").slice(0, 2).join("/")
                );
                if (!item.children) {
                  return (
                    <NavigationMenu.Item key={item.label}>
                      <NavigationMenu.Link asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            "rounded-pill px-4 py-2 text-sm font-medium transition-colors hover:bg-cream",
                            isActive ? "text-maple-red-deep" : "text-ink"
                          )}
                        >
                          {item.label}
                        </Link>
                      </NavigationMenu.Link>
                    </NavigationMenu.Item>
                  );
                }
                return (
                  <NavigationMenu.Item key={item.label} className="relative">
                    <NavigationMenu.Trigger
                      className={cn(
                        "group flex items-center gap-1 rounded-pill px-4 py-2 text-sm font-medium transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green data-[state=open]:bg-cream",
                        isActive ? "text-fresh-green-deep" : "text-ink"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                        strokeWidth={2}
                        aria-hidden
                      />
                    </NavigationMenu.Trigger>
                    <NavigationMenu.Content className="absolute right-0 top-full mt-2 w-72 rounded-card border border-line bg-paper p-2 shadow-xl">
                      <ul className="flex flex-col">
                        {item.children.map((child, i) => (
                          <motion.li
                            key={child.href}
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2, delay: i * 0.03 }}
                          >
                            <NavigationMenu.Link asChild>
                              <Link
                                href={child.href}
                                className="block rounded-md px-3 py-2.5 text-sm text-ink transition-colors hover:bg-cream"
                              >
                                <span className="font-medium">{child.label}</span>
                                {child.description && (
                                  <span className="mt-0.5 block text-xs text-ink-soft">
                                    {child.description}
                                  </span>
                                )}
                              </Link>
                            </NavigationMenu.Link>
                          </motion.li>
                        ))}
                      </ul>
                    </NavigationMenu.Content>
                  </NavigationMenu.Item>
                );
              })}
            </NavigationMenu.List>
          </NavigationMenu.Root>

          <div className="flex items-center gap-3">
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href="/contact?type=quote">Request a Quote</Link>
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </motion.div>

      <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} />
    </header>
  );
}
