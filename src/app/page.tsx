import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import { WhoWeAreSection } from "@/components/sections/who-we-are-section";
import { StatsSection } from "@/components/sections/stats-section";
import { MissionVisionSection } from "@/components/sections/mission-vision-section";
import { OurValuesSection } from "@/components/sections/our-values-section";
import { BusinessesTilesSection } from "@/components/sections/businesses-tiles-section";
import { ProductsShowcaseSection } from "@/components/sections/products-showcase-section";
import { OurFarmsTeaserSection } from "@/components/sections/our-farms-teaser-section";
import { WhatSetsUsApartSection } from "@/components/sections/what-sets-us-apart-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { NewsTeaserSection } from "@/components/sections/news-teaser-section";

export const metadata: Metadata = {
  title: "Canadian Food Export to Dubai & the GCC",
  description:
    "Maple Fresh Foods is a Canadian-owned food export house supplying table eggs to Dubai and the GCC, expanding into dairy, grains, and produce.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhoWeAreSection />
      <StatsSection />
      <MissionVisionSection />
      <OurValuesSection />
      <BusinessesTilesSection />
      <ProductsShowcaseSection />
      <OurFarmsTeaserSection />
      <WhatSetsUsApartSection />
      <CertificationsSection />
      <TestimonialsSection />
      <CtaBanner />
      <NewsTeaserSection />
    </>
  );
}
