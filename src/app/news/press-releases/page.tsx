import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { newsArticles } from "@/content/news";

export const metadata: Metadata = {
  title: "Press Releases",
  description: "Press releases from Maple Fresh Foods.",
};

export default function PressReleasesPage() {
  const releases = newsArticles.filter((a) => a.category === "press-release");

  return (
    <>
      <PageHero title="Press releases" compact />
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <StaggerGroup className="divide-y divide-line" stagger={0.06}>
          {releases.map((release) => (
            <StaggerItem key={release.slug} className="flex items-center justify-between gap-4 py-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-ink-soft">
                  {new Date(release.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <Link
                  href={`/news/${release.slug}`}
                  className="mt-1 block font-display font-semibold text-ink transition-colors hover:text-fresh-green-deep"
                >
                  {release.title}
                </Link>
              </div>
              <FileText className="h-5 w-5 shrink-0 text-ink-soft" strokeWidth={1.75} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </>
  );
}
