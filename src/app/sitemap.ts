import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { businessUnits } from "@/content/businesses";
import { productCategories } from "@/content/products";
import { newsArticles } from "@/content/news";

/**
 * §21 — individual URLs per Business unit and Product category, not
 * anchor-only sections, for indexing depth.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about/who-we-are",
    "/about/our-story",
    "/about/management-team",
    "/about/mission-vision",
    "/about/quality-standards",
    "/about/why-canadian-owned",
    "/export",
    "/news",
    "/news/press-releases",
    "/news/media-gallery",
    "/careers",
    "/careers/why-join-us",
    "/careers/job-openings",
    "/careers/apply",
    "/contact",
  ];

  const businessRoutes = businessUnits.map((u) => `/businesses/${u.slug}`).concat("/businesses/our-farms");
  const productRoutes = productCategories.map((p) => `/products/${p.slug}`);
  const articleRoutes = newsArticles.map((a) => `/news/${a.slug}`);

  const allRoutes = [...staticRoutes, ...businessRoutes, ...productRoutes, ...articleRoutes];

  return allRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
