"use client";

import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  CalendarClock,
  Droplets,
  Egg,
  Globe2,
  PackageCheck,
  Ship,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";

interface HomepageStat {
  label: string;
  value: string;
  descriptor: string;
  icon: LucideIcon;
}

const homepageStats: HomepageStat[] = [
  { icon: Egg, value: "100M+", label: "Eggs exported", descriptor: "Grade A eggs shipped to Gulf buyers to date" },
  { icon: Globe2, value: "6", label: "GCC markets served", descriptor: "UAE, KSA, Kuwait, Oman, Bahrain & Qatar" },
  { icon: BadgeCheck, value: "Grade A", label: "The only standard we export", descriptor: "CFIA-graded, candled, and cold-chained" },
  { icon: Truck, value: "98%", label: "On-time delivery rate", descriptor: "Shipments landing inside the agreed window" },
  { icon: PackageCheck, value: "40M", label: "Egg supply capacity / year", descriptor: "Annual volume behind our egg contracts" },
  { icon: Droplets, value: "12M L", label: "Dairy capacity / year", descriptor: "Milk and ghee ready as dairy scales" },
  { icon: CalendarClock, value: "5+", label: "Years in operation", descriptor: "Building the Canada-to-GCC corridor" },
  { icon: Ship, value: "CA → GCC", label: "Canadian farms to Gulf tables", descriptor: "Direct sourcing, no anonymous middle layer" },
];

/** Counts the leading digits of a value up on scroll-into-view; non-numeric values render as-is. */
function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (mounted && isInView && ref.current && match && !reduce) {
      const target = parseInt(match[1], 10);
      const controls = animate(0, target, {
        duration: 1.4,
        ease: "easeOut",
        onUpdate: (latest) => {
          if (ref.current) ref.current.textContent = Math.floor(latest).toString();
        },
      });
      return () => controls.stop();
    }
  }, [mounted, isInView, match, reduce]);

  if (!match) {
    return <span>{value}</span>;
  }

  const [, target, suffix] = match;
  return (
    <span className="inline-flex items-baseline">
      <span ref={ref}>{mounted && !reduce ? "0" : target}</span>
      <span>{suffix}</span>
    </span>
  );
}

/**
 * §8.5 / §11 "By the numbers" — a deliberate brand-colour moment (§13): the
 * logo's deep green as the band, gold figures as the accent, and a red rule
 * tying back to the maple crest. Figures count up on scroll-reveal; cards
 * stagger in via the CSS/IntersectionObserver reveal system (reliable in this
 * stack). Capacity-framed figures per §11 — confirm with client before launch.
 */
export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-paper text-ink">
      {/* Faint warm tint low-left, keeping the white band from feeling flat */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(208,27,38,0.05),_transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-maple-red">
            <span className="h-3 w-0.5 rounded bg-maple-red-bright" aria-hidden />
            By the numbers
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
            Volume, standards, and reach you can plan a supply chain around.
          </h2>
          <p className="mt-4 max-w-[60ch] text-ink-soft">
            Maple Fresh Foods moves Grade A table eggs, dairy, and fresh produce from
            Canadian farms to GCC tables at contract scale. These are the figures behind
            that promise — the export volume, market coverage, and delivery reliability
            importers across Dubai and the Gulf build their procurement plans on.
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4"
          stagger={0.06}
        >
          {homepageStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <StaggerItem
                key={stat.label}
                className="group flex flex-col gap-3 bg-paper p-7 transition-colors duration-300 hover:bg-cream"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-maple-red/8 text-maple-red ring-1 ring-maple-red/15 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="mt-1 block font-display text-4xl font-bold tracking-tight text-maple-red md:text-[2.75rem]">
                  <StatValue value={stat.value} />
                </span>
                <span className="block font-display text-base font-semibold text-ink">
                  {stat.label}
                </span>
                <span className="block text-sm leading-relaxed text-ink-soft">
                  {stat.descriptor}
                </span>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <Reveal delay={0.1}>
          <p className="mt-8 text-sm text-ink-soft">
            Capacity-framed figures; full substantiation available to buyers on request.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
