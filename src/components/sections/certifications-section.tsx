import Image from "next/image";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { certifications } from "@/content/certifications";

/**
 * §8.10 Certifications & Standards — CORRECTED §8.10.
 *
 * Renders nothing until real certification documents exist. "No section is
 * better than a section that visibly announces it's not ready." When the
 * client provides issued certificates, populate `certifications` and this
 * section lights up automatically with badge + name.
 */
export function CertificationsSection() {
  if (certifications.length === 0) return null;

  return (
    <section className="border-y border-line bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-ink">
          Certifications &amp; standards
        </h2>
        <StaggerGroup
          className="mt-8 flex flex-wrap items-center justify-center gap-8"
          stagger={0.06}
        >
          {certifications.map((cert) => (
            <StaggerItem key={cert.id} className="flex flex-col items-center gap-2">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-line">
                <Image src={cert.badgeImage.src} alt={cert.badgeImage.alt} fill sizes="64px" className="object-cover" />
              </div>
              <span className="text-xs text-ink-soft">{cert.name}</span>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
