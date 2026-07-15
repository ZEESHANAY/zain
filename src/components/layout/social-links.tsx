import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Social brand icons (§8.14 / §9.7). Brand logos come from react-icons, NOT
 * lucide (lucide doesn't reliably cover these). Each links to the platform
 * homepage — real accounts are placeholders pending the client (§22).
 */
const links = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: FaInstagram },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FaFacebookF },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: FaLinkedinIn },
  { label: "TikTok", href: siteConfig.social.tiktok, Icon: FaTiktok },
  { label: "WhatsApp", href: siteConfig.social.whatsapp, Icon: FaWhatsapp },
] as const;

export function SocialLinks({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Maple Fresh Foods on ${label}`}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
              variant === "dark"
                ? "border border-paper/25 text-paper/80 hover:bg-paper/15 hover:text-paper"
                : "border border-fresh-green/25 text-fresh-green-deep hover:bg-fresh-green hover:text-paper",
            )}
          >
            <Icon className="h-4 w-4" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
