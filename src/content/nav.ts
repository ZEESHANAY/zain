import type { NavItem } from "./types";

/** Primary nav — PRD §7. Full depth, do not flatten. */
export const primaryNav: NavItem[] = [
  {
    label: "About",
    href: "/about/who-we-are",
    children: [
      { label: "Who We Are", href: "/about/who-we-are" },
      {
        label: "Our Story",
        href: "/about/our-story",
        description: "Founding and Canadian registration narrative",
      },
      { label: "Management Team", href: "/about/management-team" },
      { label: "Mission & Vision", href: "/about/mission-vision" },
      { label: "Quality Standards", href: "/about/quality-standards" },
      {
        label: "Why Canadian-Owned Matters",
        href: "/about/why-canadian-owned",
      },
    ],
  },
  {
    label: "Businesses",
    href: "/businesses/eggs",
    children: [
      { label: "Maple Fresh Eggs", href: "/businesses/eggs" },
      { label: "Maple Fresh Dairy", href: "/businesses/dairy" },
      { label: "Maple Fresh Grains", href: "/businesses/grains" },
      { label: "Maple Fresh Produce", href: "/businesses/produce" },
      {
        label: "Our Farms",
        href: "/businesses/our-farms",
        description: "Sourcing and production facilities",
      },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Products", href: "/products" },
      { label: "Table Eggs", href: "/products/table-eggs" },
      { label: "Milk & Dairy", href: "/products/milk-dairy" },
      { label: "Rice", href: "/products/rice" },
      { label: "Wheat & Flour", href: "/products/wheat-flour" },
      { label: "Fruits", href: "/products/fruits" },
      { label: "Vegetables", href: "/products/vegetables" },
    ],
  },
  {
    label: "Export",
    href: "/export",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "News",
    href: "/news",
    children: [
      { label: "News & Articles", href: "/news" },
      { label: "Press Releases", href: "/news/press-releases" },
      { label: "Media Gallery", href: "/news/media-gallery" },
    ],
  },
  {
    label: "Careers",
    href: "/careers",
    children: [
      { label: "Careers at Maple Fresh Foods", href: "/careers" },
      { label: "Why Join Us?", href: "/careers/why-join-us" },
      { label: "Job Openings", href: "/careers/job-openings" },
      { label: "Apply Now", href: "/careers/apply" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const footerNav = {
  businesses: primaryNav.find((i) => i.label === "Businesses")!.children!,
  products: primaryNav.find((i) => i.label === "Products")!.children!,
  about: primaryNav.find((i) => i.label === "About")!.children!,
};
