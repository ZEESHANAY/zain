import { HeroCarousel, type HeroCarouselSlide } from "@/components/motion/hero-carousel";
import { businessUnits } from "@/content/businesses";

/**
 * Homepage category carousel — one slide per business unit (Eggs, Dairy,
 * Grains, Produce), each with its own photo, tagline, and CTA routed to that
 * unit's page (/businesses/[slug]).
 */
export function CategoryCarouselSection() {
  const slides: HeroCarouselSlide[] = businessUnits.map((unit) => ({
    image: unit.heroImage,
    eyebrow: unit.shortName,
    title: unit.name,
    subtitle: unit.tagline,
    ctaLabel: `Explore ${unit.shortName}`,
    ctaHref: `/businesses/${unit.slug}`,
  }));

  return (
    <HeroCarousel
      slides={slides}
      title="What we supply"
      contactHref="/contact"
    />
  );
}
