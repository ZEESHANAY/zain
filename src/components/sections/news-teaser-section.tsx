import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { newsArticles } from "@/content/news";

/** §8.13 News teaser, 3 latest articles, stagger fade-up + hover image-scale/lift (§17.2). */
export function NewsTeaserSection() {
  const latest = newsArticles.slice(0, 3);

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
          Latest news
        </h2>
        <Link
          href="/news"
          className="inline-flex items-center gap-2 rounded-pill border border-fresh-green-deep/20 bg-fresh-green-deep/5 px-5 py-2.5 text-sm font-semibold text-fresh-green-deep transition-colors hover:bg-fresh-green-deep hover:text-paper"
        >
          View all news
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </Link>
      </div>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.08}>
        {latest.map((article) => (
          <StaggerItem key={article.slug}>
            <Link href={`/news/${article.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-line animate-pulse">
                <Image
                  src={article.heroImage.src}
                  alt={article.heroImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wide text-ink-soft">
                {new Date(article.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <h3 className="mt-1 font-display font-semibold text-ink transition-colors group-hover:text-fresh-green-deep">
                {article.title}
              </h3>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
      </div>
    </section>
  );
}
