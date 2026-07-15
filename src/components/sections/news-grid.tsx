"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Input } from "@/components/ui/input";
import type { NewsArticle } from "@/content/types";

/**
 * §9.5 News & Articles filterable card grid. Client-side title filter;
 * real pagination should be added once article count exceeds a page's
 * worth (currently sample-sized).
 */
export function NewsGrid({ articles }: { articles: NewsArticle[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter((a) => a.title.toLowerCase().includes(q));
  }, [articles, query]);

  return (
    <div>
      <div className="relative mx-auto max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" strokeWidth={1.75} />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles"
          className="pl-11"
          aria-label="Search articles"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-ink-soft">No articles match your search.</p>
      ) : (
        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.08}>
          {filtered.map((article) => (
            <StaggerItem key={article.slug}>
              <Link href={`/news/${article.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card">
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
                <p className="mt-1.5 text-sm text-ink-soft">{article.excerpt}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}
    </div>
  );
}
