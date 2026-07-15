import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, FileCheck, Snowflake } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Badge } from "@/components/ui/badge";
import { flickr } from "@/content/images";

export const metadata: Metadata = {
  title: "Export",
  description:
    "Markets served by Maple Fresh Foods: Dubai and the UAE today, expanding across the GCC.",
};

const markets = [
  { name: "United Arab Emirates", status: "active" as const, note: "Primary market, Dubai-based import" },
  { name: "Saudi Arabia", status: "expanding" as const, note: "GCC expansion target" },
  { name: "Qatar", status: "expanding" as const, note: "GCC expansion target" },
  { name: "Kuwait", status: "expanding" as const, note: "GCC expansion target" },
  { name: "Bahrain", status: "expanding" as const, note: "GCC expansion target" },
  { name: "Oman", status: "expanding" as const, note: "GCC expansion target" },
];

const capabilities = [
  {
    icon: Snowflake,
    title: "Cold-chain logistics",
    body: "Temperature-controlled handling maintained from packing through to arrival at the buyer's dock.",
  },
  {
    icon: FileCheck,
    title: "Export documentation",
    body: "Compliance paperwork prepared per shipment, ahead of UAE and wider GCC customs requirements.",
  },
  {
    icon: MapPin,
    title: "Structured to grow",
    body: "Built so new GCC markets can be added without a change to how the business operates.",
  },
];

export default function ExportPage() {
  return (
    <>
      <PageHero
        title="Export"
        subtitle="Dubai and the UAE today, structured to expand across the GCC."
        image={{
          src: flickr("shipping,container,port", 150, 1600, 700),
          alt: "Shipping containers at a port",
          isPlaceholder: true,
        }}
      />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-2xl font-bold text-ink">Markets served</h2>
        <StaggerGroup
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
          stagger={0.06}
        >
          {markets.map((market) => (
            <StaggerItem key={market.name}>
              <div className="flex items-start gap-3 rounded-card border border-line bg-paper p-5">
                <MapPin
                  className={
                    market.status === "active"
                      ? "h-5 w-5 shrink-0 text-maple-red"
                      : "h-5 w-5 shrink-0 text-ink-soft"
                  }
                  strokeWidth={1.75}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-ink">{market.name}</h3>
                    {market.status === "active" && <Badge variant="success">Active</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-ink-soft">{market.note}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Dubai/GCC skyline visual band : deep green */}
      <section className="bg-fresh-green-deep text-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-xl">
              <Image
                src={flickr("dubai,skyline", 151, 1200, 900)}
                alt="Dubai skyline — the primary GCC market"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <h2 className="font-display text-3xl font-bold">Trade &amp; logistics capability</h2>
            <StaggerGroup className="mt-8 space-y-6" stagger={0.08}>
              {capabilities.map((cap) => (
                <StaggerItem key={cap.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-bright">
                    <cap.icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-paper">{cap.title}</h3>
                    <p className="mt-1 text-sm text-paper/75">{cap.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <Reveal className="text-ink-soft">
          <p>
            As the GCC footprint grows, this page is structured to support a per-country
            &ldquo;presence&rdquo; breakdown without requiring a change to the site&apos;s
            information architecture.
          </p>
        </Reveal>
      </section>

      <CtaBanner
        title="Exporting to a new market?"
        subtitle="Get in touch about export capability for your country or region."
        ctaLabel="General Inquiry"
        ctaHref="/contact?type=general"
      />
    </>
  );
}
