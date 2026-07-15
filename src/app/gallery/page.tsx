import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { MediaGalleryGrid } from "@/components/sections/media-gallery-grid";
import { galleryItems } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Maple Fresh Foods facility and product gallery — Canadian egg farms, dairy processing, grains, fresh produce, and logistics operations.",
};

/**
 * Public-facing photo gallery page. Shows all facility and product photography
 * organised by category. Uses the existing MediaGalleryGrid component with
 * filter tabs and lightbox.
 */
export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Operations"
        title="Gallery"
        subtitle="Behind every shipment — Canadian farms, rigorous grading, cold-chain logistics, and import-ready packaging for the GCC."
      />

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <MediaGalleryGrid items={galleryItems} />
        </div>
      </section>
    </>
  );
}
