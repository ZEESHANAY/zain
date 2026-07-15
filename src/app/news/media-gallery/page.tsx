import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { MediaGalleryGrid } from "@/components/sections/media-gallery-grid";
import { mediaGalleryItems } from "@/content/news";

export const metadata: Metadata = {
  title: "Media Gallery",
  description: "Photo gallery from Maple Fresh Foods facilities.",
};

export default function MediaGalleryPage() {
  return (
    <>
      <PageHero title="Media gallery" compact />
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <MediaGalleryGrid items={mediaGalleryItems} />
      </section>
    </>
  );
}
