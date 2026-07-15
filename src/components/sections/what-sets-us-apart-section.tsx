import { ShieldCheck, PackageCheck, Clock } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { MapleLeafBadge } from "@/components/layout/maple-leaf-badge";

type Point = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
};

const points: Point[] = [
  {
    icon: MapleLeafBadge,
    title: "Canadian-owned, Canadian-registered",
    body: "The trust lever none of our direct comparisons in this market can claim.",
  },
  {
    icon: PackageCheck,
    title: "Cold chain, documented",
    body: "Temperature-controlled handling from grading through to arrival, on paper.",
  },
  {
    icon: Clock,
    title: "Built to scale by category",
    body: "Eggs today, dairy next, grains and produce after, under one standard.",
  },
  {
    icon: ShieldCheck,
    title: "Export documentation prepared per shipment",
    body: "Compliance paperwork ready ahead of the buyer's customs process.",
  },
];

/** §8.9 What Sets Us Apart, one bullet explicitly framed around Canadian ownership. */
export function WhatSetsUsApartSection() {
  return (
    <section className="bg-maple-red-darker text-paper">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <h2 className="max-w-xl font-display text-3xl font-bold md:text-4xl">
          What sets us apart
        </h2>

        <StaggerGroup
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2"
          stagger={0.07}
        >
          {points.map((point) => (
            <StaggerItem key={point.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-bright">
                <point.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display font-semibold text-paper">{point.title}</h3>
                <p className="mt-1.5 max-w-[42ch] text-sm text-paper/75">{point.body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
