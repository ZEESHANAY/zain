import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Snowflake, MapPin, FileCheck2 } from "lucide-react";
import { HeroCarousel } from "@/components/motion/hero-carousel";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/reveal";
import { StatCounter } from "@/components/motion/stat-counter";
import { TiltCard } from "@/components/motion/tilt-card";
import { FacilityVideo } from "@/components/motion/facility-video";
import { Button } from "@/components/ui/button";
import { productCategories } from "@/content/products";
import type { BusinessUnit } from "@/content/types";

const whyChoose = [
  { icon: ShieldCheck, title: "Canadian sourcing standard", body: "Held to the same provenance and food-safety expectations that anchor the Maple Fresh name in the GCC." },
  { icon: Snowflake, title: "Unbroken cold chain", body: "Temperature control is maintained at every handoff, from source through packing to arrival." },
  { icon: MapPin, title: "Traceable to source", body: "Every shipment traces to a specific production partner, not an anonymous supply pool." },
  { icon: FileCheck2, title: "Export-ready documentation", body: "Compliance paperwork is prepared per shipment, ahead of the buyer's customs process." },
];

/**
 * §9.2 / §9.8 repeatable template for Eggs / Dairy / Grains / Produce — full
 * six-section depth: Hero + jump-nav → About → Facilities & Scale (stat + video)
 * → Why Choose Us → Our Process → Get a Quote. `status` never renders as a
 * visible label; every unit gets the same confident treatment. Section-rhythm
 * colour alternation per §13 (cream → green → cream → green-tint → cream).
 */
export function BusinessUnitTemplate({ unit }: { unit: BusinessUnit }) {
  const relatedProducts = productCategories.filter((p) =>
    unit.relatedProductSlugs.includes(p.slug),
  );

  const jump = [
    { href: "#about", label: `About ${unit.shortName}` },
    { href: "#facilities", label: "Facilities & scale" },
    { href: "#why", label: "Why choose us" },
    { href: "#process", label: "Our process" },
    { href: "#quote", label: "Get a quote" },
  ];

  const carouselSlides = [unit.heroImage, ...unit.gallery].map((image) => ({
    image,
    eyebrow: unit.shortName,
  }));

  return (
    <>
      <HeroCarousel
        slides={carouselSlides}
        title={unit.name}
        subtitle={unit.tagline}
        ctaLabel="See our process"
        ctaHref="#process"
        contactHref={`/contact?type=quote&category=${unit.slug}`}
      />

      {/* Jump nav */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-30 border-y border-line bg-paper/90 backdrop-blur"
      >
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-6 py-3 text-sm">
          {jump.map((j) => (
            <a
              key={j.href}
              href={j.href}
              className="whitespace-nowrap rounded-pill px-4 py-1.5 text-ink-soft transition-colors hover:bg-fresh-green-tint hover:text-fresh-green-deep"
            >
              {j.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 1 — About [Unit] : cream */}
      <section id="about" className="scroll-mt-32 bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
            <Reveal className="space-y-5 text-ink-soft">
              <h2 className="font-display text-3xl font-bold text-ink">
                About {unit.name}
              </h2>
              <p className="max-w-[60ch] text-lg">{unit.description}</p>
              <p className="max-w-[60ch]">{unit.processDescription}</p>
            </Reveal>
            <StaggerGroup className="grid grid-cols-2 gap-4" stagger={0.08}>
              {unit.gallery.slice(0, 4).map((img) => (
                <StaggerItem key={img.src}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-sm">
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover" />
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 2 — Facilities & Scale : deep green, light text */}
      <section id="facilities" className="scroll-mt-32 bg-fresh-green-deep text-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <Reveal>
              <FacilityVideo video={unit.video} />
            </Reveal>
            <Reveal delay={0.1} className="space-y-6">
              <h2 className="font-display text-3xl font-bold">Facilities &amp; scale</h2>
              <p className="max-w-[52ch] text-paper/80">
                {unit.shortName} moves through temperature-controlled facilities built
                for consistent, export-grade output at volume.
              </p>
              <div className="rounded-card border border-paper/15 bg-paper/5 p-6">
                <StatCounter stat={unit.stat} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 — Why Choose Us : cream */}
      <section id="why" className="scroll-mt-32 bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink">
              Why choose Maple Fresh {unit.shortName}
            </h2>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2" stagger={0.08}>
            {whyChoose.map((item) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full gap-4 rounded-card border border-line bg-paper p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-fresh-green-tint text-fresh-green-deep">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{item.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4 — Our Process + related products : green tint */}
      <section id="process" className="scroll-mt-32 bg-fresh-green-tint">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink">Our process</h2>
            <p className="mt-3 max-w-[60ch] text-ink-soft">{unit.processDescription}</p>
          </Reveal>

          {relatedProducts.length > 0 && (
            <>
              <h3 className="mt-12 font-display text-lg font-semibold text-fresh-green-deep">
                Related products
              </h3>
              <StaggerGroup className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2" stagger={0.08}>
                {relatedProducts.map((product) => (
                  <StaggerItem key={product.slug}>
                    <TiltCard>
                      <Link href={`/products/${product.slug}`} className="flex items-center gap-4 p-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md">
                          <Image src={product.heroImage.src} alt={product.heroImage.alt} fill sizes="80px" className="object-cover" />
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-ink">{product.name}</h3>
                          <p className="mt-1 text-sm text-ink-soft">View product details</p>
                        </div>
                      </Link>
                    </TiltCard>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </>
          )}
        </div>
      </section>

      {/* 5 — Get a Quote : earthy brown grounding band */}
      <section id="quote" className="scroll-mt-32 bg-earth text-paper">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold">
              Ready to source {unit.shortName.toLowerCase()}?
            </h2>
            <p className="mx-auto mt-3 max-w-[48ch] text-paper/80">
              Tell us your volume and destination market and we&apos;ll prepare a quote
              with documentation for GCC import.
            </p>
            <Button size="lg" variant="gold" asChild className="mt-8">
              <Link href={`/contact?type=quote&category=${unit.slug}`}>
                Request a Quote for {unit.shortName}
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
