import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Logo mark (client-provided crest, `public/logo.png` — a square badge, not
 * a wide wordmark) paired with the company name as text, since the crest
 * alone reads as an unlabeled icon at header scale. Text uses the existing
 * `maple-red` token, which already happens to match the crest's dominant
 * red — no new colors introduced.
 */
export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5", className)}
    >
      <Image
        src="/logo.png"
        alt=""
        width={1500}
        height={1499}
        priority
        className={cn(
          "h-11 w-11 shrink-0 object-contain md:h-12 md:w-12",
          variant === "light" && "brightness-0 invert opacity-90",
        )}
      />
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-display text-base font-bold md:text-lg",
            variant === "light" ? "text-paper" : "text-maple-red",
          )}
        >
          {siteConfig.wordmarkSplit.primary}
        </span>
        <span
          className={cn(
            "text-xs font-medium uppercase tracking-[0.14em]",
            variant === "light" ? "text-paper/60" : "text-ink-soft",
          )}
        >
          {siteConfig.wordmarkSplit.secondary}
        </span>
      </span>
    </Link>
  );
}
