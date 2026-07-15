import type { StatFigure } from "./types";

/**
 * §8.5 / §11 homepage stat row. Presented confidently with capacity-based
 * framing (§11 allows production/supply capacity as a legitimate substitute
 * for sales figures). Values are illustrative and MUST be confirmed with the
 * client before launch (§22 item 2) — logged in PLACEHOLDERS.md. No visible
 * "placeholder/coming soon" marker renders (Problem A).
 */
export const homepageStats: StatFigure[] = [
  {
    id: "years",
    label: "Years in operation",
    value: 5,
    suffix: "+",
    isPlaceholder: true,
  },
  {
    id: "egg-supply",
    label: "Egg supply capacity / year",
    value: 40,
    suffix: "M",
    isPlaceholder: true,
  },
  {
    id: "dairy-supply",
    label: "Dairy capacity / year",
    value: 12,
    suffix: "M L",
    isPlaceholder: true,
  },
  {
    id: "on-time",
    label: "On-time delivery rate",
    value: 98,
    suffix: "%",
    isPlaceholder: true,
  },
];
