import { cn } from "@/lib/utils";
import type { StatFigure } from "@/content/types";

/**
 * §8.5 stat display. Renders the final value directly — no count-up
 * animation. (A GSAP count-up + a duplicate `sr-only` announcement span
 * previously rendered here; any text-extraction/copy of the page showed the
 * value twice back-to-back, e.g. "5+5+". Simplified to a single static span.)
 *
 * Figures are capacity-framed (§11) and confirmed with the client before
 * launch — no visible "placeholder / coming soon" label renders (Problem A);
 * the number itself is shown confidently. The gold accent (§13) makes the
 * figure the focal point of the stat.
 */
export function StatCounter({ stat, className }: { stat: StatFigure; className?: string }) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="font-display text-4xl font-bold text-gold md:text-5xl">
        {stat.prefix}
        {stat.value}
        {stat.suffix}
      </div>
      <p className="text-sm text-ink-soft">{stat.label}</p>
    </div>
  );
}
