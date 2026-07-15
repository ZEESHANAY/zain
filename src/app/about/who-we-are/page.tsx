import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { StatStrip } from "@/components/sections/stat-strip";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { flickr } from "@/content/images";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Maple Fresh Foods is a Canadian-registered food export house built around one umbrella company, starting with eggs and expanding into dairy, grains, and produce.",
};

export default function WhoWeArePage() {
  return (
    <>
      <PageHero
        title="Who we are"
        subtitle="A Canadian-registered food export house, built to scale one category at a time."
        image={{
          src: flickr("farm,eggs,agriculture", 120, 1600, 700),
          alt: "Maple Fresh Foods sourcing and production",
          isPlaceholder: true,
        }}
      />

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <Reveal className="space-y-5 text-ink-soft">
          <p>
            Maple Fresh Foods was founded as a single umbrella company, deliberately, so that
            eggs today and dairy, grains, and produce tomorrow could all live under one
            already-credible brand rather than requiring a rebrand with every new category.
          </p>
          <p>
            The company is registered in Canada, and that registration is the center of how we
            position ourselves in the Dubai and wider GCC market: as a Canadian-owned supplier,
            in a market where food-safety provenance is one of the first things a serious buyer
            checks.
          </p>
          <p>
            Leadership brings together export trade experience and food-quality operations, with
            full profiles available on our{" "}
            <a
              href="/about/management-team"
              className="font-medium text-fresh-green-deep underline-offset-4 hover:underline"
            >
              Management Team
            </a>{" "}
            page.
          </p>
        </Reveal>
      </section>

      <StatStrip />

      <CtaBanner
        title="See how the business is organized"
        subtitle="Explore each operating unit, from eggs live today to the categories coming next."
        ctaLabel="View our businesses"
        ctaHref="/businesses/eggs"
      />
    </>
  );
}
