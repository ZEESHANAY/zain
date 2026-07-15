import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { SocialLinks } from "@/components/layout/social-links";
import { siteConfig } from "@/content/site";
import { flickr } from "@/content/images";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Maple Fresh Foods for quotes, general inquiries, careers, or press.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; category?: string }>;
}) {
  const { type } = await searchParams;

  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Quotes, general inquiries, careers, or press — reach the team directly."
        image={{
          src: flickr("office,building,exterior", 160, 1600, 700),
          alt: "Maple Fresh Foods office",
          isPlaceholder: true,
        }}
      />

      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-2">
          <Reveal className="space-y-8">
            <div className="space-y-4 text-ink-soft">
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-fresh-green" strokeWidth={1.75} />
                {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.line3}
              </p>
              <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3 transition-colors hover:text-ink">
                <Phone className="h-5 w-5 shrink-0 text-fresh-green" strokeWidth={1.75} />
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 transition-colors hover:text-ink">
                <Mail className="h-5 w-5 shrink-0 text-fresh-green" strokeWidth={1.75} />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-ink"
              >
                <FaWhatsapp className="h-5 w-5 shrink-0 text-fresh-green" />
                Chat on WhatsApp
              </a>
            </div>

            <div>
              <p className="text-sm font-medium text-ink">Follow us</p>
              <SocialLinks className="mt-3" />
            </div>

            <div className="overflow-hidden rounded-card border border-line shadow-sm">
              <iframe
                title="Maple Fresh Foods location"
                src="https://www.google.com/maps?q=100+King+Street+West+Toronto&output=embed"
                width="100%"
                height="280"
                loading="lazy"
                className="block"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-card border border-line bg-paper p-6 shadow-sm sm:p-8">
              <ContactForm defaultInquiryType={type} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
