import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { newsArticles, getArticleBySlug } from "@/content/news";

export function generateStaticParams() {
  return newsArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = newsArticles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={article.category === "press-release" ? "Press release" : "Article"}
        title={article.title}
        image={article.heroImage}
      />

      <article className="mx-auto max-w-2xl px-6 pb-16">
        <Reveal className="space-y-5 text-ink-soft">
          {article.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </Reveal>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-cream">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="font-display text-xl font-bold text-ink">Related articles</h2>
            <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.08}>
              {related.map((item) => (
                <StaggerItem key={item.slug}>
                  <Link href={`/news/${item.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                      <Image
                        src={item.heroImage.src}
                        alt={item.heroImage.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-3 font-display font-semibold text-ink transition-colors group-hover:text-fresh-green-deep">
                      {item.title}
                    </h3>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}
    </>
  );
}
