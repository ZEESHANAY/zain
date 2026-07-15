import type { BusinessUnit } from "./types";
import { flickr } from "./images";

/** Self-hosted placeholder clip — swap for real facility footage (§12). */
const PLACEHOLDER_CLIP = "/video/facility-placeholder.mp4";

/**
 * §9.2 — Businesses (operating units).
 *
 * `status` is retained as internal data (drives CTA tone/routing) but is NEVER
 * rendered as a visible "planned / in development" label — every unit gets the
 * same confident treatment (§9.8). Imagery is contextual placeholder
 * photography (§12/§22) keyed to each unit's literal subject.
 */
export const businessUnits: BusinessUnit[] = [
  {
    slug: "eggs",
    name: "Maple Fresh Eggs",
    shortName: "Eggs",
    status: "live",
    tagline: "Our founding category — graded, packed, and export-ready.",
    description:
      "Maple Fresh Eggs is the business Maple Fresh Foods launched with: graded, packed, and export-ready table eggs sourced from Canadian production partners and shipped to Dubai and the wider GCC.",
    heroImage: {
      src: flickr("eggs,farm", 301, 1600, 1000),
      alt: "Fresh eggs at a grading facility",
      isPlaceholder: true,
    },
    gallery: [
      { src: flickr("hen,chicken", 302, 1000, 800), alt: "Laying hens", isPlaceholder: true },
      { src: flickr("henhouse,poultry", 303, 1000, 800), alt: "Henhouse", isPlaceholder: true },
      { src: flickr("egg,grading", 304, 1000, 800), alt: "Egg grading line", isPlaceholder: true },
      { src: flickr("eggs,packing", 305, 1000, 800), alt: "Egg packing", isPlaceholder: true },
      { src: flickr("eggs,carton", 306, 1000, 800), alt: "Cartoned eggs ready for export", isPlaceholder: true },
    ],
    video: {
      src: PLACEHOLDER_CLIP,
      poster: flickr("henhouse,poultry", 307, 1600, 900),
      label: "Henhouse and egg grading",
      isPlaceholderClip: true,
    },
    stat: {
      id: "eggs-capacity",
      label: "Annual supply capacity",
      value: 40,
      suffix: "M eggs",
      isPlaceholder: true,
    },
    processDescription:
      "Eggs are graded, candled, and packed under cold-chain conditions before export, with documentation prepared for UAE import requirements at every shipment.",
    relatedProductSlugs: ["table-eggs"],
  },
  {
    slug: "dairy",
    name: "Maple Fresh Dairy",
    shortName: "Dairy",
    status: "in-development",
    tagline: "Milk and ghee under the same Canadian-registered umbrella.",
    description:
      "Maple Fresh Dairy brings milk and ghee to GCC buyers under the same Canadian-registered umbrella, held to the same sourcing and cold-chain standard as our founding egg business.",
    heroImage: {
      src: flickr("dairy,farm", 311, 1600, 1000),
      alt: "Dairy farm and processing",
      isPlaceholder: true,
    },
    gallery: [
      { src: flickr("dairy,cow", 312, 1000, 800), alt: "Dairy cows", isPlaceholder: true },
      { src: flickr("cow,pasture", 313, 1000, 800), alt: "Cows at pasture", isPlaceholder: true },
      { src: flickr("milking,dairy", 314, 1000, 800), alt: "Milking parlour", isPlaceholder: true },
      { src: flickr("milk,bottling", 315, 1000, 800), alt: "Bottling line", isPlaceholder: true },
      { src: flickr("milk,bottle", 316, 1000, 800), alt: "Bottled milk", isPlaceholder: true },
    ],
    video: {
      src: PLACEHOLDER_CLIP,
      poster: flickr("milking,dairy", 317, 1600, 900),
      label: "Milking and bottling",
      isPlaceholderClip: true,
    },
    stat: {
      id: "dairy-capacity",
      label: "Milk & ghee, launching soon",
      value: 12,
      suffix: "M L / yr",
      isPlaceholder: true,
    },
    processDescription:
      "Dairy sourcing and processing partners are finalized alongside carton design, carrying the same cold-chain discipline from farm through bottling to export.",
    relatedProductSlugs: ["milk-dairy"],
  },
  {
    slug: "grains",
    name: "Maple Fresh Grains",
    shortName: "Grains",
    status: "planned",
    tagline: "Staple rice and wheat, held to the same sourcing standard.",
    description:
      "Rice and wheat extend the Maple Fresh Foods range into staple grains for GCC importers, applying the same Canadian sourcing standard that built our egg business.",
    heroImage: {
      src: flickr("wheat,field", 321, 1600, 1000),
      alt: "Wheat field at harvest",
      isPlaceholder: true,
    },
    gallery: [
      { src: flickr("wheat,harvest", 322, 1000, 800), alt: "Wheat harvest", isPlaceholder: true },
      { src: flickr("rice,paddy", 323, 1000, 800), alt: "Rice paddy", isPlaceholder: true },
      { src: flickr("grain,silo", 324, 1000, 800), alt: "Grain silos", isPlaceholder: true },
      { src: flickr("wheat,grain", 325, 1000, 800), alt: "Harvested grain", isPlaceholder: true },
      { src: flickr("flour,mill", 326, 1000, 800), alt: "Milling", isPlaceholder: true },
    ],
    video: {
      src: PLACEHOLDER_CLIP,
      poster: flickr("wheat,harvest", 327, 1600, 900),
      label: "Field to silo",
      isPlaceholderClip: true,
    },
    stat: {
      id: "grains-capacity",
      label: "Rice & wheat, expanding",
      value: 25,
      suffix: "K tonnes",
      isPlaceholder: true,
    },
    processDescription:
      "Sourcing partnerships for rice and wheat carry the same documentation and cold-chain discipline into staple grains for the GCC market.",
    relatedProductSlugs: ["rice", "wheat-flour"],
  },
  {
    slug: "produce",
    name: "Maple Fresh Produce",
    shortName: "Produce",
    status: "planned",
    tagline: "Fresh fruit and vegetables, complete cold-chain handling.",
    description:
      "Fruits and vegetables round out the Maple Fresh Foods umbrella as a complete Canadian food-export house, with the same quality and cold-chain standards applied end to end.",
    heroImage: {
      src: flickr("orchard,fruit", 331, 1600, 1000),
      alt: "Fruit orchard and vegetable fields",
      isPlaceholder: true,
    },
    gallery: [
      { src: flickr("orchard,trees", 332, 1000, 800), alt: "Orchard", isPlaceholder: true },
      { src: flickr("vegetable,field", 333, 1000, 800), alt: "Vegetable field", isPlaceholder: true },
      { src: flickr("fruit,harvest", 334, 1000, 800), alt: "Fruit harvest", isPlaceholder: true },
      { src: flickr("vegetables,crate", 335, 1000, 800), alt: "Harvest crates", isPlaceholder: true },
      { src: flickr("fresh,produce", 336, 1000, 800), alt: "Fresh produce", isPlaceholder: true },
    ],
    video: {
      src: PLACEHOLDER_CLIP,
      poster: flickr("fruit,harvest", 337, 1600, 900),
      label: "Orchard and field harvest",
      isPlaceholderClip: true,
    },
    stat: {
      id: "produce-capacity",
      label: "Fruit & vegetables, expanding",
      value: 18,
      suffix: "K tonnes",
      isPlaceholder: true,
    },
    processDescription:
      "Cold-chain produce logistics carry fruit and vegetables from harvest crate to GCC arrival without breaking temperature control.",
    relatedProductSlugs: ["fruits", "vegetables"],
  },
];

/** §9.2 Our Farms — the primary differentiator page; widest gallery on the site. */
export const ourFarms = {
  heroImage: {
    src: flickr("farm,agriculture", 350, 1800, 1100),
    alt: "Maple Fresh Foods sourcing and production",
    isPlaceholder: true,
  },
  video: {
    src: PLACEHOLDER_CLIP,
    poster: flickr("farm,facility", 351, 1800, 1000),
    label: "Full facilities walkthrough",
    isPlaceholderClip: true,
  },
  galleryImages: [
    { src: flickr("farm,barn", 352, 1000, 1200), alt: "Facility exterior", isPlaceholder: true },
    { src: flickr("egg,grading", 353, 1000, 1200), alt: "Grading line", isPlaceholder: true },
    { src: flickr("cold,storage", 354, 1000, 1200), alt: "Cold storage", isPlaceholder: true },
    { src: flickr("warehouse,packing", 355, 1000, 1200), alt: "Packing and export prep", isPlaceholder: true },
    { src: flickr("chicken,farm", 356, 1000, 1200), alt: "Poultry sourcing", isPlaceholder: true },
    { src: flickr("dairy,cow", 357, 1000, 1200), alt: "Dairy sourcing", isPlaceholder: true },
    { src: flickr("wheat,field", 358, 1000, 1200), alt: "Grain sourcing", isPlaceholder: true },
    { src: flickr("logistics,truck", 359, 1000, 1200), alt: "Cold-chain logistics", isPlaceholder: true },
  ],
  storySteps: [
    {
      title: "Sourced at the farm",
      body: "Every shipment traces back to a specific production partner, not an anonymous supply pool.",
    },
    {
      title: "Graded and packed under cold chain",
      body: "Temperature-controlled handling from grading through packing keeps product quality consistent across the full export journey.",
    },
    {
      title: "Documented for GCC import",
      body: "Export documentation and compliance paperwork are prepared per shipment, ahead of the buyer's customs process.",
    },
    {
      title: "Shipped to Dubai and the GCC",
      body: "Cold-chain logistics carry through to arrival, so what leaves the facility is what reaches the buyer.",
    },
  ],
};
