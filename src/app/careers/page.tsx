import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { jobOpenings } from "@/content/careers";
import { flickr } from "@/content/images";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Maple Fresh Foods, a Canadian-owned food export house.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Careers at Maple Fresh Foods"
        subtitle="Build the Canadian side of a food export house scaling into new categories."
        image={{
          src: flickr("team,office,warehouse", 130, 1600, 700),
          alt: "The Maple Fresh Foods team at work",
          isPlaceholder: true,
        }}
      />

      <section className="mx-auto max-w-3xl px-6 pb-16 text-center">
        <Reveal className="text-ink-soft">
          <p>
            We&apos;re a small, growing team building a Canadian-owned food export brand from
            eggs into a multi-category business. Most roles sit across trade, quality, and
            sales, spanning our Toronto and Dubai operations.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/careers/job-openings">
              View job openings
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/careers/why-join-us">Why join us?</Link>
          </Button>
        </Reveal>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-2xl font-bold text-ink">Open roles</h2>
          <StaggerGroup className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3" stagger={0.06}>
            {jobOpenings.map((job) => (
              <StaggerItem key={job.slug}>
                <Link
                  href="/careers/job-openings"
                  className="block rounded-card border border-line bg-paper p-5 transition-colors hover:bg-fresh-green-tint"
                >
                  <h3 className="font-display font-semibold text-ink">{job.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">
                    {job.department} &middot; {job.location}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
