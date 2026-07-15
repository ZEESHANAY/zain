"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Snowflake,
  Package,
  FileCheck2,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from "lucide-react";
import { TiltCard } from "@/components/motion/tilt-card";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { businessUnits } from "@/content/businesses";
import type { ProductCategory, ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

const whyChoose = [
  {
    icon: ShieldCheck,
    title: "Canadian-owned provenance",
    body: "The trust lever GCC buyers value most, applied to every category in the range.",
  },
  {
    icon: Snowflake,
    title: "Cold-chain integrity",
    body: "Temperature-controlled handling from source through to GCC arrival.",
  },
  {
    icon: Package,
    title: "Retail & bulk formats",
    body: "Packaging built for both shelf and HORECA / distributor volumes.",
  },
  {
    icon: FileCheck2,
    title: "Import-ready paperwork",
    body: "Documentation prepared per shipment for a smooth customs process.",
  },
];

/* ─── Lightbox ────────────────────────────────────────────────────────── */

function Lightbox({
  images,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: {
  images: ImageAsset[];
  activeIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const active = images[activeIndex];
  if (!active) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ink)]/90 backdrop-blur-sm"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft") onPrev();
        if (e.key === "ArrowRight") onNext();
      }}
    >
      <div
        className="relative mx-4 max-h-[90vh] max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
          <Image
            src={active.src}
            alt={active.alt}
            fill
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-contain"
            priority
          />
        </div>

        {/* Caption */}
        <p className="mt-3 text-center text-sm text-[var(--color-paper)]/70">{active.alt}</p>

        {/* Controls */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-ink)] text-[var(--color-paper)] transition-colors hover:bg-[var(--color-fresh-green)]"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-ink)]/70 text-[var(--color-paper)] backdrop-blur-sm transition-colors hover:bg-[var(--color-fresh-green)]"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-ink)]/70 text-[var(--color-paper)] backdrop-blur-sm transition-colors hover:bg-[var(--color-fresh-green)]"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </>
        )}

        {/* Dot indicators */}
        {images.length > 1 && (
          <div className="mt-4 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-200",
                  i === activeIndex
                    ? "w-5 bg-[var(--color-gold-bright)]"
                    : "w-1.5 bg-[var(--color-paper)]/30"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Gallery Grid ────────────────────────────────────────────────────── */

function ProductGallery({ images }: { images: ImageAsset[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const goTo = (delta: number) =>
    setLightboxIndex((prev) => {
      if (prev === null) return prev;
      return (prev + delta + images.length) % images.length;
    });

  return (
    <>
      <StaggerGroup
        className="grid grid-cols-2 gap-3 md:grid-cols-3"
        stagger={0.05}
      >
        {images.map((img, i) => (
          <StaggerItem key={img.src}>
            <button
              type="button"
              onClick={() => setLightboxIndex(i)}
              aria-label={`View larger: ${img.alt}`}
              className="group relative block w-full overflow-hidden rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-fresh-green)]"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              {/* Overlay on hover */}
              <span className="absolute inset-0 flex items-center justify-center bg-[var(--color-ink)]/0 transition-colors duration-300 group-hover:bg-[var(--color-ink)]/40">
                <ZoomIn
                  className="h-6 w-6 text-[var(--color-paper)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  strokeWidth={1.5}
                />
              </span>
            </button>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => goTo(-1)}
          onNext={() => goTo(1)}
        />
      )}
    </>
  );
}

/* ─── Template ────────────────────────────────────────────────────────── */

/**
 * §9.3 / §9.8 repeatable template for all 6 Products pages — full depth:
 * Hero → Description → About (specs + SKUs) → Gallery → Why choose → Get a quote.
 * Live and planned categories share the SAME confident treatment (§3) — no
 * visible "planned/placeholder" label renders; only CTA routing differs.
 * Section-rhythm colour alternation per §13.
 */
export function ProductPageTemplate({ product }: { product: ProductCategory }) {
  const sourceBusiness = businessUnits.find(
    (u) => u.slug === product.sourcedFromBusinessSlug
  );
  const isLive = product.status === "live";
  const galleryImages = [
    ...product.galleryImages ?? [],
    ...product.packshotImages,
  ];

  return (
    <>
      <PageHero
        title={product.name}
        subtitle={product.description}
        image={product.heroImage}
      />

      {/* 1 — Description + Specs + SKUs : cream */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">

            {/* Left: description + specs + SKUs */}
            <Reveal className="md:col-span-2 space-y-10">

              {/* Long description */}
              {product.longDescription && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-ink">
                    About {product.name}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {product.longDescription.split("\n\n").map((para, i) => (
                      <p key={i} className="text-ink-soft leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications */}
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">
                  Specifications
                </h2>
                <dl className="mt-4 divide-y divide-line">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between py-3 text-sm">
                      <dt className="text-ink-soft">{spec.label}</dt>
                      <dd className="font-medium text-ink text-right max-w-[60%]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Range / SKUs */}
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">
                  Available Range
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {product.skus.map((sku) => (
                    <li
                      key={sku.name}
                      className="flex items-center gap-2.5 rounded-lg border border-fresh-green/15 bg-paper px-4 py-3 text-sm text-ink"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
                      {sku.name}
                    </li>
                  ))}
                </ul>
              </div>

              {sourceBusiness && (
                <p className="text-sm text-ink-soft">
                  Sourced from{" "}
                  <Link
                    href={`/businesses/${sourceBusiness.slug}`}
                    className="font-medium text-fresh-green-deep underline-offset-4 hover:underline"
                  >
                    our farms
                  </Link>
                  .
                </p>
              )}
            </Reveal>

            {/* Right: CTA card */}
            <Reveal
              delay={0.1}
              className="h-fit rounded-card border border-fresh-green/20 bg-fresh-green-tint p-6"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {isLive ? "Order this product" : "Enquire about this range"}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">
                {isLive
                  ? "Request a quote with your volume and destination market."
                  : "Tell us what you need and we'll follow up as this range comes online."}
              </p>

              <Button size="lg" className="mt-5 w-full" asChild>
                <Link
                  href={
                    isLive
                      ? `/contact?type=quote&category=${product.slug}`
                      : `/contact?type=general&category=${product.slug}`
                  }
                >
                  {isLive ? "Request a Quote" : "General Inquiry"}
                </Link>
              </Button>

              {/* Key facts */}
              {isLive && (
                <div className="mt-6 space-y-2 border-t border-fresh-green/15 pt-5">
                  {[
                    "Grade A Canadian quality",
                    "GCC import-ready documentation",
                    "Full cold-chain integrity",
                    "CFIA certified supply",
                  ].map((fact) => (
                    <div key={fact} className="flex items-center gap-2 text-xs text-ink-soft">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-fresh-green" />
                      {fact}
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2 — Photo Gallery : deep green band */}
      {galleryImages.length > 0 && (
        <section className="bg-fresh-green-deep text-paper">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Reveal>
              <h2 className="font-display text-2xl font-bold">
                {product.name} Gallery
              </h2>
              <p className="mt-2 max-w-[52ch] text-sm text-paper/60">
                Facility, product, and packaging photography for {product.name.toLowerCase()}.
              </p>
            </Reveal>
            <div className="mt-8">
              <ProductGallery images={galleryImages} />
            </div>
          </div>
        </section>
      )}

      {/* 3 — Why choose : cream */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink">
              Why buyers choose Maple Fresh {product.shortName}
            </h2>
          </Reveal>
          <StaggerGroup
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2"
            stagger={0.08}
          >
            {whyChoose.map((item) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full gap-4 rounded-card border border-line bg-paper p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-fresh-green-tint text-fresh-green-deep">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">{item.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4 — Get a quote : earthy brown grounding band */}
      <section className="bg-earth text-paper">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold">
              Source {product.name.toLowerCase()} with Maple Fresh
            </h2>
            <p className="mx-auto mt-3 max-w-[48ch] text-paper/80">
              Canadian-owned, GCC-trusted. Send us your requirement and we&apos;ll
              take it from there.
            </p>
            <Button size="lg" variant="gold" asChild className="mt-8">
              <Link
                href={
                  isLive
                    ? `/contact?type=quote&category=${product.slug}`
                    : `/contact?type=general&category=${product.slug}`
                }
              >
                {isLive ? "Request a Quote" : "Make an Enquiry"}
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
