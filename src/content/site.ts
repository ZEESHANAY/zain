export const siteConfig = {
  name: "Maple Fresh Foods",
  wordmarkSplit: { primary: "Maple Fresh", secondary: "Foods" },
  tagline: "Canadian-owned. GCC-trusted.",
  description:
    "Canadian-owned food export house supplying eggs, and expanding into dairy, grains, and produce, for Dubai and the wider GCC market.",
  url: "https://www.maplefreshfoods.com",
  phone: "+1 (416) 555-0142",
  phoneDubai: "+971 4 555 0198",
  email: "info@maplefreshfoods.com",
  quoteEmail: "sales@maplefreshfoods.com",
  address: {
    line1: "Maple Fresh Foods Inc.",
    line2: "100 King Street West, Suite 3400",
    line3: "Toronto, ON M5X 1A1, Canada",
  },
  /**
   * Social handles/accounts don't exist yet (§22) — each links to the
   * PLATFORM HOMEPAGE, not a fabricated handle. Swap for real account URLs
   * once the client provides them (logged in PLACEHOLDERS.md).
   * `whatsappNumber` is a placeholder in E.164 digits-only form for wa.me.
   */
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    tiktok: "https://www.tiktok.com/",
    whatsapp: "https://wa.me/971555550198",
  },
  whatsappNumber: "971555550198",
} as const;

export const inquiryTypes = [
  { value: "general", label: "General inquiry" },
  { value: "quote", label: "Request a quote" },
  { value: "careers", label: "Careers" },
  { value: "press", label: "Press & media" },
] as const;
