import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { StickyScrollReveal } from "@/components/motion/sticky-scroll-reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { flickr } from "@/content/images";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "From founding to Canadian registration to our first export shipment, the timeline behind Maple Fresh Foods.",
};

const storySteps = [
  {
    title: "Founding",
    body: "Maple Fresh Foods is founded as a single umbrella company, structured from day one to carry more than one food category.",
  },
  {
    title: "Canadian registration",
    body: "The company completes Canadian registration, the credential that anchors every trust claim we make in the GCC market.",
  },
  {
    title: "First export shipment",
    body: "Table eggs ship to Dubai for the first time, the category the company was built around.",
  },
  {
    title: "Today",
    body: "Eggs are live, dairy carton design is underway, and grains and produce are scoped as the next categories to activate.",
  },
];

const storyImages = [
  { src: flickr("farm,eggs", 121, 1000, 1250), alt: "Founding — the egg business", isPlaceholder: true },
  { src: flickr("canada,flag", 122, 1000, 1250), alt: "Canadian registration", isPlaceholder: true },
  { src: flickr("shipping,container,port", 123, 1000, 1250), alt: "First export shipment to Dubai", isPlaceholder: true },
  { src: flickr("warehouse,logistics", 124, 1000, 1250), alt: "Maple Fresh Foods today", isPlaceholder: true },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        title="Our story"
        subtitle="Founding, Canadian registration, and our first export shipment, in order."
        compact
      />

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <StickyScrollReveal steps={storySteps} images={storyImages} />
      </section>

      <CtaBanner
        title="Why Canadian ownership is the center of this story"
        subtitle="Read the full argument for why it matters to a GCC buyer."
        ctaLabel="Why Canadian-owned matters"
        ctaHref="/about/why-canadian-owned"
      />
    </>
  );
}
