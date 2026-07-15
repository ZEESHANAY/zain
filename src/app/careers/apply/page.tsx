import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { ApplyForm } from "@/components/forms/apply-form";
import { flickr } from "@/content/images";

export const metadata: Metadata = {
  title: "Apply Now",
  description: "Apply to a role at Maple Fresh Foods.",
};

const highlights = [
  "Cross-border work across Canada and the GCC",
  "Ground floor of a growing category range",
  "Small team with real ownership",
];

export default function ApplyPage() {
  return (
    <>
      <PageHero
        title="Apply now"
        subtitle="Tell us about yourself and attach your resume — we read every application."
        image={{
          src: flickr("team,office,meeting", 131, 1600, 700),
          alt: "The Maple Fresh Foods team",
          isPlaceholder: true,
        }}
      />

      {/* Two-column: context + imagery beside the form : cream */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-2">
          <Reveal className="space-y-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-lg">
              <Image
                src={flickr("warehouse,worker,logistics", 132, 1200, 900)}
                alt="Working at Maple Fresh Foods"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Why you&apos;ll want to be here
              </h2>
              <ul className="mt-4 space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-ink-soft">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-fresh-green" strokeWidth={1.75} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-card border border-line bg-paper p-6 shadow-sm sm:p-8">
              <ApplyForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
