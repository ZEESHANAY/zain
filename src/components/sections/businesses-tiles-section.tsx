import Link from "next/link";
import Image from "next/image";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { flickr } from "@/content/images";

type Tile = { label: string; href: string; image: string; keyword: string };

/**
 * §8.6 Our Businesses tile row (Freshload's 6-tile pattern), mirroring the
 * Businesses nav — one contextual image per unit (media requirement). "Cold
 * Chain & Logistics" has no dedicated §9.2 sub-page, so it routes to Our Farms.
 */
const tiles: Tile[] = [
  { label: "Maple Fresh Eggs", href: "/businesses/eggs", image: flickr("eggs,farm", 140, 800, 600), keyword: "eggs" },
  { label: "Maple Fresh Dairy", href: "/businesses/dairy", image: flickr("dairy,cow", 141, 800, 600), keyword: "dairy" },
  { label: "Maple Fresh Grains", href: "/businesses/grains", image: flickr("wheat,field", 142, 800, 600), keyword: "grains" },
  { label: "Maple Fresh Produce", href: "/businesses/produce", image: flickr("vegetables,fresh", 143, 800, 600), keyword: "produce" },
  { label: "Our Farms", href: "/businesses/our-farms", image: flickr("farm,barn", 144, 800, 600), keyword: "farms" },
  { label: "Cold Chain & Logistics", href: "/businesses/our-farms", image: flickr("cold,storage,warehouse", 145, 800, 600), keyword: "logistics" },
];

export function BusinessesTilesSection() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
            Our businesses
          </h2>
          <p className="mt-4 text-ink-soft">
            One Canadian-registered company, organized as operating units that scale with each
            new category.
          </p>
        </div>

        <StaggerGroup
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5"
          stagger={0.06}
        >
          {tiles.map((tile) => (
            <StaggerItem key={tile.label}>
              <Link
                href={tile.href}
                className="group relative block aspect-[4/3] overflow-hidden rounded-card bg-line animate-pulse shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98]"
              >
                <Image
                  src={tile.image}
                  alt={tile.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-fresh-green-darker/85 via-fresh-green-deep/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5 font-display text-lg font-semibold text-paper">
                  {tile.label}
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
