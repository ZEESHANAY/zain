import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TiltCard } from "@/components/motion/tilt-card";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { productCategories } from "@/content/products";

/** §8.7 Meridian-style category blocks, each using the 3D Card Effect (§14.3) on hover. */
export function ProductsShowcaseSection() {
  return (
    <section className="bg-cream-deep">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
            Our products
          </h2>
          <p className="mt-3 max-w-[50ch] text-ink-soft">
            From table eggs shipping today to dairy, grains, and produce — one
            Canadian-owned range, held to a single standard.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-pill border border-fresh-green-deep/20 bg-fresh-green-deep/5 px-5 py-2.5 text-sm font-semibold text-fresh-green-deep transition-colors hover:bg-fresh-green-deep hover:text-paper"
        >
          View all products
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </Link>
      </div>

      <StaggerGroup
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.08}
      >
        {productCategories.map((product) => (
          <StaggerItem key={product.slug}>
            <TiltCard>
              <Link href={`/products/${product.slug}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-card bg-line animate-pulse">
                  <Image
                    src={product.heroImage.src}
                    alt={product.heroImage.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">
                    {product.skus.length} named SKU{product.skus.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </Link>
            </TiltCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
      </div>
    </section>
  );
}
