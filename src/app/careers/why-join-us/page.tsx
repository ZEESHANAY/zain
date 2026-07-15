import type { Metadata } from "next";
import Image from "next/image";
import { Globe2, TrendingUp, Users } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { flickr } from "@/content/images";

export const metadata: Metadata = {
  title: "Why Join Us?",
  description: "Culture and benefits at Maple Fresh Foods.",
};

const reasons = [
  { icon: Globe2, title: "Cross-border by design", body: "Work spans Canadian sourcing and GCC sales, not a single-market role." },
  { icon: TrendingUp, title: "Ground floor of a growing range", body: "Join while it's eggs-only and help build out dairy, grains, and produce." },
  { icon: Users, title: "Small team, real ownership", body: "Decisions move fast, and individual contributions are visible across the business." },
];

export default function WhyJoinUsPage() {
  return (
    <>
      <PageHero
        title="Why join us?"
        subtitle="A cross-border food-export house where your work reaches from Canadian farms to Gulf buyers."
        image={{
          src: flickr("office,team,working", 133, 1600, 700),
          alt: "The Maple Fresh Foods team collaborating",
          isPlaceholder: true,
        }}
      />

      {/* Reasons : cream cards */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-3" stagger={0.08}>
            {reasons.map((reason) => (
              <StaggerItem key={reason.title}>
                <div className="flex h-full flex-col rounded-card border border-line bg-paper p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-fresh-green-tint text-fresh-green-deep">
                    <reason.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 font-display font-semibold text-ink">{reason.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft">{reason.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Culture band : deep green with image */}
      <section className="bg-fresh-green-deep text-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-xl">
              <Image
                src={flickr("warehouse,team,logistics", 134, 1200, 900)}
                alt="Inside a Maple Fresh Foods facility"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-paper/85">
            <h2 className="font-display text-3xl font-bold text-paper">
              Build something from the ground up
            </h2>
            <p>
              We&apos;re early enough that the people who join now shape how the company
              operates — from how we source and grade to how we win and keep GCC buyers.
            </p>
            <p>
              If you want visible impact over a narrow lane, this is the stage to join.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
