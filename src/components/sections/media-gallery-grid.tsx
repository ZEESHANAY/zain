"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { FacilityVideo } from "@/components/motion/facility-video";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import type { MediaGalleryItem } from "@/content/types";
import { cn } from "@/lib/utils";

const ALL = "All";

/**
 * Real media gallery: facility filter (Radix Tabs, reused not reinvented)
 * + bento-varied grid (every 5th tile is a 2×2 feature cell, not a uniform
 * square grid) + click-to-open lightbox (Radix Dialog) with arrow-key
 * navigation between images. Supports optional video items via the existing
 * FacilityVideo pattern — inert until real facility footage exists.
 */
export function MediaGalleryGrid({ items }: { items: MediaGalleryItem[] }) {
  const facilities = useMemo(
    () => [ALL, ...Array.from(new Set(items.map((item) => item.facility)))],
    [items],
  );
  const [filter, setFilter] = useState<string>(ALL);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === ALL ? items : items.filter((item) => item.facility === filter)),
    [items, filter],
  );

  const active = activeIndex !== null ? filtered[activeIndex] : null;

  const goTo = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null || filtered.length === 0) return current;
        return (current + delta + filtered.length) % filtered.length;
      });
    },
    [filtered.length],
  );

  return (
    <div>
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="h-auto flex-wrap justify-start gap-1.5">
          {facilities.map((facility) => (
            <TabsTrigger key={facility} value={facility}>
              {facility}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <StaggerGroup
        key={filter}
        className="mt-8 grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[200px] md:grid-cols-4 lg:auto-rows-[220px]"
        stagger={0.05}
      >
        {filtered.map((item, i) => {
          const isFeature = i % 5 === 0;
          return (
            <StaggerItem key={item.id} className={cn(isFeature && "col-span-2 row-span-2")}>
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Open ${item.caption}`}
                className="group relative block h-full w-full overflow-hidden rounded-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green"
              >
                <Image
                  src={item.video?.poster ?? item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes={
                    isFeature
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 50vw, 25vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {item.video && (
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink/55 text-paper backdrop-blur-sm">
                    <Play className="h-3.5 w-3.5 translate-x-0.5" fill="currentColor" strokeWidth={0} />
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-sm font-medium text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.caption}
                </span>
              </button>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent
          className="max-w-3xl overflow-hidden p-0"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") goTo(1);
            if (e.key === "ArrowLeft") goTo(-1);
          }}
        >
          {active && (
            <div>
              <DialogTitle className="sr-only">{active.caption}</DialogTitle>
              <div className="relative aspect-[4/3] w-full bg-ink sm:aspect-[16/10]">
                {active.video ? (
                  <FacilityVideo video={active.video} rounded={false} className="h-full" />
                ) : (
                  <Image
                    src={active.image.src}
                    alt={active.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-contain"
                  />
                )}
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="text-sm font-medium text-ink">{active.caption}</p>
                  <p className="text-xs text-ink-soft">{active.facility}</p>
                </div>
                {filtered.length > 1 && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => goTo(-1)}
                      aria-label="Previous image"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-cream-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(1)}
                      aria-label="Next image"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-cream-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
