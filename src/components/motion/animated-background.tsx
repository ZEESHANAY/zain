import { cn } from "@/lib/utils";

/**
 * Animated organic background (graphics direction).
 *
 * Soft, low-opacity blobs in the brand green/gold (§13) that slowly drift and
 * breathe behind hero/section content — never competing with product
 * photography (pointer-events-none, sits behind content).
 *
 * Driven by CSS keyframe animations (see globals.css) rather than the JS
 * animation frameloop, so the motion is guaranteed to run continuously and
 * stays GPU-accelerated. The global `prefers-reduced-motion` rule freezes the
 * blobs to a static, intentional resting position (§19) — no JS needed.
 */
const blobs = [
  "blob-drift-1 left-[-8%] top-[-10%] h-80 w-80 bg-fresh-green/30",
  "blob-drift-2 right-[-6%] top-[6%] h-72 w-72 bg-gold/25",
  "blob-drift-3 bottom-[-16%] left-[28%] h-96 w-96 bg-fresh-green-bright/20",
];

export function AnimatedBackground({
  className,
  variant = "light",
}: {
  className?: string;
  /** "dark" brightens blobs for use over deep-green/brown sections */
  variant?: "light" | "dark";
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      {blobs.map((blob, i) => (
        <span
          key={i}
          className={cn(
            "absolute block rounded-full blur-3xl will-change-transform",
            variant === "dark" && "opacity-70 mix-blend-screen",
            blob,
          )}
        />
      ))}
    </div>
  );
}
