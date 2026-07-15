import Link from "next/link";
import { Logo } from "./logo";
import { SocialLinks } from "./social-links";
import { MapleLeafBadge } from "./maple-leaf-badge";
import { Reveal } from "@/components/motion/reveal";
import { footerNav } from "@/content/nav";
import { siteConfig } from "@/content/site";

/** Kinetic brand wordmark phrases, scrolled as a low-opacity texture band. */
const WORDMARK = ["Maple Fresh", "Canadian Food Export", "Farm to Gulf Table"];

/**
 * §8.14 footer — earthy near-black grounding band. Opens with a slow kinetic
 * brand-wordmark marquee (CSS-driven, pauses on hover, frozen under
 * prefers-reduced-motion), then the nav columns with animated gold link
 * underlines. Fade-up on viewport entry (§17.2). Problem A: no cert badges or
 * "pending" controls render.
 */
export function SiteFooter() {
  return (
    <footer className="bg-earth-deep text-paper/85">
      {/* Kinetic brand wordmark — a moving texture, not a headline */}
      <div
        aria-hidden
        className="relative overflow-hidden border-b border-paper/10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="marquee-track flex w-max items-center py-7">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {WORDMARK.map((word) => (
                <span
                  key={word}
                  className="flex items-center whitespace-nowrap font-display text-4xl font-bold uppercase tracking-tight text-paper/[0.15] md:text-6xl"
                >
                  {word}
                  <MapleLeafBadge className="mx-8 h-5 w-5 shrink-0 text-gold/25 md:mx-12 md:h-7 md:w-7" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Reveal as="section">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            <div className="col-span-2 md:col-span-1">
              <Logo variant="light" />
              <p className="mt-4 max-w-[28ch] text-sm text-paper/70">
                {siteConfig.description}
              </p>
              <SocialLinks variant="dark" className="mt-5" />
            </div>

            <FooterColumn title="Businesses" items={footerNav.businesses} />
            <FooterColumn title="Products" items={footerNav.products} />
            <FooterColumn title="Company" items={footerNav.about} />
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-8 text-xs text-paper/60 md:flex-row md:items-center md:justify-between">
            <p>
              {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
              {siteConfig.address.line3}
            </p>
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold text-paper">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group relative inline-block text-sm text-paper/70 transition-colors hover:text-paper"
            >
              {item.label}
              {/* Gold underline that grows from the left on hover */}
              <span
                aria-hidden
                className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
