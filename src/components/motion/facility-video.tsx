"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VideoAsset } from "@/content/types";

/**
 * §12 / §20 facility video.
 *
 * - Contextual poster image required (carries the real subject meaning).
 * - Muted / autoplay / loop / playsInline only — never audible.
 * - Lazy: the <video> src is not attached until the block scrolls near the
 *   viewport (IntersectionObserver), and `preload="none"` keeps it off the
 *   critical path so it doesn't hurt the Lighthouse mobile score.
 * - prefers-reduced-motion (§19): the clip never loads; the poster shows as a
 *   static, intentional image with no play affordance.
 *
 * The moving footage is a self-hosted placeholder (see PLACEHOLDERS.md); the
 * poster is contextual. Swap `video.src` for real facility footage later.
 */
export function FacilityVideo({
  video,
  className,
  rounded = true,
}: {
  video: VideoAsset;
  className?: string;
  rounded?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (reduceMotion || !containerRef.current) return;
    const el = containerRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const showVideo = inView && !reduceMotion;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-video overflow-hidden bg-fresh-green-deep",
        rounded && "rounded-card shadow-xl",
        className,
      )}
    >
      {/* Poster — always rendered; the static state under reduced motion. */}
      <Image
        src={video.poster}
        alt={video.label}
        fill
        sizes="(max-width: 1024px) 100vw, 1024px"
        className={cn(
          "object-cover transition-opacity duration-700",
          showVideo ? "opacity-0" : "opacity-100",
        )}
      />

      {showVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={video.src}
          poster={video.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label={video.label}
        />
      )}

      {/* Static play affordance only when reduced motion suppresses playback */}
      {reduceMotion && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper/90 text-fresh-green-deep shadow-lg">
            <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" strokeWidth={0} />
          </span>
        </div>
      )}

      <span className="absolute bottom-3 left-4 rounded-pill bg-ink/55 px-3 py-1 text-xs font-medium text-paper backdrop-blur-sm">
        {video.label}
      </span>
    </div>
  );
}
