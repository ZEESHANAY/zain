import Image from "next/image";
import type { ImageAsset } from "@/content/types";

/**
 * Continuous horizontal image strip for the hero. Driven by the CSS
 * `marquee-scroll` keyframe (see globals.css) rather than a Framer tween, so
 * it animates reliably and freezes automatically under prefers-reduced-motion
 * via the site's global reduced-motion rule. The track is duplicated so the
 * loop is seamless.
 */
export function ImageMarquee({ images }: { images: ImageAsset[] }) {
  const track = [...images, ...images];

  return (
    <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee-track flex w-max gap-4">
        {track.map((image, i) => (
          <div
            key={`${image.src}-${i}`}
            className="relative h-28 w-44 shrink-0 overflow-hidden rounded-card border border-white/10 shadow-lg md:h-36 md:w-56"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 176px, 224px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
