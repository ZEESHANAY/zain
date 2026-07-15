import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { productCategories } from "@/content/products";

export const metadata: Metadata = {
  title: "Products — Canadian Table Eggs, Dairy, Grains & Produce for the GCC",
  description:
    "Explore Maple Fresh Foods' full export range: Grade A Canadian table eggs, fresh milk and dairy, rice and wheat flour, and fresh fruit and vegetables — sourced from Canadian farms and shipped to Dubai and across the GCC under one accountable, cold-chain-controlled supply.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Maple Fresh Foods — Canadian Food Export Products for the GCC",
    description:
      "Grade A table eggs, dairy, grains, and fresh produce from Canadian farms to Gulf tables. One Canadian-owned range, one standard.",
    locale: "en_AE",
    type: "website",
  },
};

const liveCount = productCategories.filter((p) => p.status === "live").length;

/** SEO points reinforced on the products index — plain-language buyer signals. */
const assurances = [
  "Grade A, CFIA-aligned Canadian sourcing",
  "Cold chain maintained farm gate to Gulf port",
  "GCC-compliant labelling & documentation per shipment",
  "Halal-compliant supply across all six GCC markets",
];

export default function ProductsPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Maple Fresh Foods Products",
    description:
      "Canadian table eggs, dairy, grains, and fresh produce exported to Dubai and the GCC.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: productCategories.map((product, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: product.name,
        description: product.description,
        url: `/products/${product.slug}`,
      })),
    },
  };

  return (
    <>
      <JsonLd data={itemListJsonLd} />

      <PageHero
        eyebrow="Our products"
        title="One Canadian-owned range, held to a single standard."
        subtitle="From Grade A table eggs shipping today to dairy, grains, and fresh produce — every category Maple Fresh Foods exports carries the same Canadian sourcing discipline, cold-chain control, and import-ready documentation into the GCC."
        image={{
          src: "/images/hero/produce-market.jpg",
          alt: "Fresh Maple Fresh produce graded and crated for export",
          isPlaceholder: false,
        }}
      />

      {/* Intro / SEO content band */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr] md:gap-16 md:py-24">
          <Reveal className="space-y-5 text-ink-soft">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Canadian provenance, Gulf-ready supply
            </h2>
            <p className="max-w-[62ch]">
              Maple Fresh Foods is a Canadian-owned food export house built around one
              idea: bring the food-safety standard buyers expect from Canadian production
              directly to Dubai and the wider GCC. We started with table eggs — our
              highest-volume, most import-tested category — and are extending the same
              sourcing, cold-chain, and documentation discipline across dairy, grains, and
              fresh produce.
            </p>
            <p className="max-w-[62ch]">
              Every category below is priced and shipped under one contract, one invoice,
              and one accountable point of contact. Where a category is still ramping, we
              register buyer interest now and confirm lead times as supply comes online —
              no category carries a hidden &ldquo;coming soon&rdquo; asterisk at the point
              of sale.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-card border border-line bg-paper p-6 shadow-sm">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-fresh-green-deep">
                Every shipment carries
              </h3>
              <ul className="mt-4 space-y-3">
                {assurances.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-fresh-green-tint text-fresh-green-deep">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Category grid */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-4">
          <StaggerGroup
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            stagger={0.08}
          >
            {productCategories.map((product) => (
              <StaggerItem key={product.slug}>
                <TiltCard className="h-full">
                  <Link href={`/products/${product.slug}`} className="flex h-full flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-t-card">
                      <Image
                        src={product.heroImage.src}
                        alt={product.heroImage.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-lg font-bold text-ink">{product.name}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                        {product.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-fresh-green-deep">
                        View {product.shortName.toLowerCase()} details
                        <ArrowRight className="h-4 w-4" strokeWidth={2} />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Quote CTA */}
      <section className="bg-fresh-green-deep text-paper">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold">
              {liveCount === 1 ? "Shipping today, scaling by category." : "One range, one contract."}
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-paper/80">
              Send us the product, the volume, and the destination market. We&apos;ll come
              back within one business day with a price and the documentation your customs
              process needs.
            </p>
            <Button size="lg" variant="gold" asChild className="mt-8">
              <Link href="/contact?type=quote">Request a Quote</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
