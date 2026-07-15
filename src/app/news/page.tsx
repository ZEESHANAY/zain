import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { NewsGrid } from "@/components/sections/news-grid";
import { newsArticles } from "@/content/news";

export const metadata: Metadata = {
  title: "News & Articles",
  description:
    "News and articles from Maple Fresh Foods on GCC food import standards, cold-chain logistics, and company updates.",
};

export default function NewsPage() {
  const articles = newsArticles.filter((a) => a.category === "article");

  return (
    <>
      <PageHero title="News & articles" compact />
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <NewsGrid articles={articles} />
      </section>
    </>
  );
}
