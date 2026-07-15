/**
 * CMS-shaped content types — PRD §16.
 *
 * These mirror what a headless CMS (Sanity/Strapi, per §15/§16.3) document
 * schema would look like, so the static data in this folder can be swapped
 * for real CMS queries later without touching page components. Every module
 * listed in §16.2 has a corresponding type here.
 *
 * Provisioning an actual Sanity/Strapi project (account creation, dataset
 * setup) is a step only the client can take — see PLACEHOLDERS.md.
 */

export type ImageAsset = {
  src: string;
  alt: string;
  /** true = this is a stand-in image, not real client photography/renders */
  isPlaceholder: boolean;
};

export type VideoAsset = {
  /** Self-hosted or CDN mp4. The moving footage is a placeholder clip. */
  src: string;
  /** Contextual poster image — carries the real subject meaning (§12). */
  poster: string;
  /** Accessible label / caption for the clip. */
  label: string;
  /** true = the moving footage is a stand-in for real facility footage. */
  isPlaceholderClip: boolean;
};

export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export type StatFigure = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  isPlaceholder: boolean;
  /** Category isn't live yet — render a static "coming soon" state, no count-up */
  comingSoon?: boolean;
};

export type BusinessCategoryStatus = "live" | "in-development" | "planned";

export type BusinessUnit = {
  slug: string;
  name: string;
  shortName: string;
  status: BusinessCategoryStatus;
  tagline: string;
  description: string;
  heroImage: ImageAsset;
  /** 4–5 contextual images per unit (§9.8 imagery density). */
  gallery: ImageAsset[];
  /** Short contextual clip for the unit (§12). */
  video: VideoAsset;
  stat: StatFigure;
  processDescription: string;
  relatedProductSlugs: string[];
};

export type ProductStatus = "live" | "planned";

export type ProductSku = {
  name: string;
  note?: string;
};

export type ProductCategory = {
  slug: string;
  name: string;
  shortName: string;
  status: ProductStatus;
  /** One-sentence product intro — shown as the hero subtitle on the product page. */
  description?: string;
  /** Multi-paragraph rich description — shown above specs. */
  longDescription?: string;
  heroImage: ImageAsset;
  packshotImages: ImageAsset[];
  galleryImages?: ImageAsset[];
  skus: ProductSku[];
  specs: { label: string; value: string }[];
  sourcedFromBusinessSlug: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  image: ImageAsset;
  isPlaceholder: boolean;
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  badgeImage: ImageAsset;
  isPlaceholder: boolean;
};

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  date: string;
  category: "article" | "press-release";
  heroImage: ImageAsset;
  /** Illustrative sample content, not a real published article yet */
  isPlaceholder: boolean;
};

export type MediaGalleryItem = {
  id: string;
  image: ImageAsset;
  caption: string;
  facility: string;
  /** Present once real facility footage exists — renders the tile/lightbox
   * entry as video (via FacilityVideo) instead of a static photo. */
  video?: VideoAsset;
};

export type JobOpening = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
};

export type ManagementProfile = {
  name: string;
  title: string;
  bio: string;
  image: ImageAsset;
  isPlaceholder: boolean;
};
