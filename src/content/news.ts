import type { NewsArticle, MediaGalleryItem } from "./types";
import { flickr } from "./images";

/**
 * §9.5 News. Entries are illustrative sample content demonstrating the page
 * mechanics (grid, filtering, article template) — logged in PLACEHOLDERS.md.
 * `isPlaceholder` is retained as internal data but NO visible "sample content"
 * label renders (Problem A). Imagery is contextual to each article's subject.
 */
export const newsArticles: NewsArticle[] = [
  {
    slug: "gcc-food-import-standards-2026",
    title: "What GCC import standards mean for overseas food suppliers",
    excerpt:
      "A look at the documentation and cold-chain expectations Dubai-based importers apply when evaluating a new international supplier.",
    body: [
      "Buyers across the GCC increasingly expect suppliers to document cold-chain handling from origin through to arrival, not just at the border.",
      "For new entrants, that means building traceability into the export process from day one rather than retrofitting it later.",
    ],
    date: "2026-05-12",
    category: "article",
    heroImage: {
      src: flickr("shipping,container,port", 401, 1200, 800),
      alt: "Shipping containers at a port",
      isPlaceholder: true,
    },
    isPlaceholder: true,
  },
  {
    slug: "cold-chain-egg-export-notes",
    title: "Notes on cold-chain handling for egg exports",
    excerpt:
      "Grading, candling, and packing steps that keep table eggs consistent across a multi-day export journey.",
    body: [
      "Consistency across a shipment starts well before the eggs reach a packing line.",
      "Temperature control at each handoff point is what separates a reliable exporter from an inconsistent one.",
    ],
    date: "2026-04-03",
    category: "article",
    heroImage: {
      src: flickr("cold,storage,warehouse", 402, 1200, 800),
      alt: "Cold storage facility",
      isPlaceholder: true,
    },
    isPlaceholder: true,
  },
  {
    slug: "canadian-registration-milestone",
    title: "Maple Fresh Foods advances Canadian registration",
    excerpt:
      "An update on the registration process underpinning the company's Canadian-owned positioning in GCC markets.",
    body: [
      "Maple Fresh Foods continues to formalize its Canadian registration, the foundation of its provenance positioning in the Gulf.",
      "Registration milestones will be published here as they are confirmed.",
    ],
    date: "2026-03-18",
    category: "press-release",
    heroImage: {
      src: flickr("canada,flag", 403, 1200, 800),
      alt: "Canadian flag",
      isPlaceholder: true,
    },
    isPlaceholder: true,
  },
];

/** §9.5 Media Gallery — a real photo/video grid, not a stub. */
export const mediaGalleryItems: MediaGalleryItem[] = [
  { id: "media-1", image: { src: flickr("farm,barn", 411, 1000, 1000), alt: "Facility exterior", isPlaceholder: true }, caption: "Facility exterior", facility: "Our Farms" },
  { id: "media-2", image: { src: flickr("egg,grading", 412, 1000, 1000), alt: "Egg grading line", isPlaceholder: true }, caption: "Egg grading line", facility: "Maple Fresh Eggs" },
  { id: "media-3", image: { src: flickr("cold,storage", 413, 1000, 1000), alt: "Cold storage", isPlaceholder: true }, caption: "Cold storage", facility: "Our Farms" },
  { id: "media-4", image: { src: flickr("dairy,cow", 414, 1000, 1000), alt: "Dairy sourcing", isPlaceholder: true }, caption: "Dairy sourcing", facility: "Maple Fresh Dairy" },
  { id: "media-5", image: { src: flickr("wheat,field", 415, 1000, 1000), alt: "Grain sourcing", isPlaceholder: true }, caption: "Grain sourcing", facility: "Maple Fresh Grains" },
  { id: "media-6", image: { src: flickr("eggs,packing", 416, 1000, 1000), alt: "Packing line", isPlaceholder: true }, caption: "Packing line", facility: "Maple Fresh Eggs" },
  { id: "media-7", image: { src: flickr("shipping,container", 417, 1000, 1000), alt: "Export logistics", isPlaceholder: true }, caption: "Export logistics", facility: "Export" },
  { id: "media-8", image: { src: flickr("henhouse,poultry", 418, 1000, 1000), alt: "Poultry sourcing", isPlaceholder: true }, caption: "Poultry sourcing", facility: "Maple Fresh Eggs" },
];

export function getArticleBySlug(slug: string) {
  return newsArticles.find((a) => a.slug === slug);
}
