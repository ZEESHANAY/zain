import type { MediaGalleryItem } from "./types";
import { flickr } from "./images";

/**
 * Client-facing gallery — all categories of Maple Fresh product and facility
 * photography, organised by facility/category for filter-tab grouping.
 * Every image uses contextual loremflickr keywords (§12 / §22).
 * Swap the `src` values for real client photography when available.
 */
export const galleryItems: MediaGalleryItem[] = [
  /* ── Eggs ───────────────────────────────────────────────────────────── */
  {
    id: "egg-01",
    image: { src: flickr("eggs,carton,grade,a", 301, 1200, 800), alt: "Grade A eggs in a retail carton", isPlaceholder: true },
    caption: "Grade A retail carton — ready for GCC shelves",
    facility: "Eggs",
  },
  {
    id: "egg-02",
    image: { src: flickr("eggs,farm,canada", 302, 1200, 800), alt: "Canadian egg farm facility", isPlaceholder: true },
    caption: "Canadian egg farm — our primary sourcing partner",
    facility: "Eggs",
  },
  {
    id: "egg-03",
    image: { src: flickr("eggs,packing,factory", 303, 1200, 800), alt: "Eggs being packed for export", isPlaceholder: true },
    caption: "Export packing facility — 30-pack and bulk tray lines",
    facility: "Eggs",
  },
  {
    id: "egg-04",
    image: { src: flickr("eggs,grading,machine", 304, 1200, 800), alt: "Egg grading and candling process", isPlaceholder: true },
    caption: "Automated grading and candling — every egg checked",
    facility: "Eggs",
  },
  {
    id: "egg-05",
    image: { src: flickr("fresh,eggs,white,tray", 305, 1200, 800), alt: "White table eggs in a bulk tray", isPlaceholder: true },
    caption: "HORECA bulk trays — the GCC food service standard",
    facility: "Eggs",
  },
  {
    id: "egg-06",
    image: { src: flickr("eggs,brown,organic", 306, 800, 800), alt: "Brown Grade A eggs", isPlaceholder: true },
    caption: "Brown table eggs — same grade A standard",
    facility: "Eggs",
  },
  {
    id: "egg-07",
    image: { src: flickr("eggs,supermarket,shelf", 307, 1200, 800), alt: "Maple Fresh eggs on a UAE supermarket shelf", isPlaceholder: true },
    caption: "On-shelf in the UAE — 12-pack retail format",
    facility: "Eggs",
  },
  {
    id: "egg-08",
    image: { src: flickr("cold,storage,eggs", 308, 1200, 800), alt: "Cold chain storage for eggs", isPlaceholder: true },
    caption: "Cold-chain storage — farm to port integrity",
    facility: "Eggs",
  },

  /* ── Dairy ──────────────────────────────────────────────────────────── */
  {
    id: "dairy-01",
    image: { src: flickr("dairy,farm,canada", 311, 1200, 800), alt: "Canadian dairy farm", isPlaceholder: true },
    caption: "Canadian dairy farm — licensed under Dairy Farmers of Canada",
    facility: "Dairy",
  },
  {
    id: "dairy-02",
    image: { src: flickr("milk,processing,plant", 312, 1200, 800), alt: "Milk processing and packaging plant", isPlaceholder: true },
    caption: "CFIA-inspected processing facility",
    facility: "Dairy",
  },
  {
    id: "dairy-03",
    image: { src: flickr("milk,carton,fresh", 313, 800, 800), alt: "Fresh whole milk 1L carton", isPlaceholder: true },
    caption: "Whole milk — 1L retail carton for GCC markets",
    facility: "Dairy",
  },
  {
    id: "dairy-04",
    image: { src: flickr("ghee,butter,pure", 314, 800, 800), alt: "Pure Canadian clarified butter (ghee)", isPlaceholder: true },
    caption: "Pure Canadian ghee — no vegetable oil additives",
    facility: "Dairy",
  },
  {
    id: "dairy-05",
    image: { src: flickr("cow,farm,canada,green", 315, 1200, 800), alt: "Dairy cows on a Canadian farm", isPlaceholder: true },
    caption: "Grass-fed dairy cows — Ontario farming partner",
    facility: "Dairy",
  },

  /* ── Grains ─────────────────────────────────────────────────────────── */
  {
    id: "grain-01",
    image: { src: flickr("wheat,field,canada,harvest", 321, 1200, 800), alt: "Canadian wheat field at harvest", isPlaceholder: true },
    caption: "Canadian wheat harvest — high-protein export grade",
    facility: "Grains",
  },
  {
    id: "grain-02",
    image: { src: flickr("flour,mill,factory", 322, 1200, 800), alt: "Flour milling facility", isPlaceholder: true },
    caption: "Federally inspected flour milling facility",
    facility: "Grains",
  },
  {
    id: "grain-03",
    image: { src: flickr("flour,bag,retail", 323, 800, 800), alt: "Retail flour bag packaging", isPlaceholder: true },
    caption: "All-purpose flour — retail and bulk export formats",
    facility: "Grains",
  },
  {
    id: "grain-04",
    image: { src: flickr("rice,paddy,field", 324, 1200, 800), alt: "Rice paddy field", isPlaceholder: true },
    caption: "Long-grain and basmati rice — sourced for GCC export",
    facility: "Grains",
  },
  {
    id: "grain-05",
    image: { src: flickr("rice,sack,export", 325, 800, 800), alt: "Rice export sacks", isPlaceholder: true },
    caption: "Bulk rice sacks — for distributors and food manufacturers",
    facility: "Grains",
  },

  /* ── Produce ────────────────────────────────────────────────────────── */
  {
    id: "produce-01",
    image: { src: flickr("apple,orchard,canada,bc", 331, 1200, 800), alt: "British Columbia apple orchard", isPlaceholder: true },
    caption: "BC apple orchard — export-grade varieties",
    facility: "Produce",
  },
  {
    id: "produce-02",
    image: { src: flickr("cherry,fruit,fresh,canada", 332, 800, 800), alt: "Fresh BC cherries", isPlaceholder: true },
    caption: "BC Bing cherries — premium export grade",
    facility: "Produce",
  },
  {
    id: "produce-03",
    image: { src: flickr("vegetables,farm,ontario", 333, 1200, 800), alt: "Ontario vegetable farm", isPlaceholder: true },
    caption: "Ontario vegetable farm — root crops and brassicas",
    facility: "Produce",
  },
  {
    id: "produce-04",
    image: { src: flickr("carrots,harvest,fresh", 334, 800, 800), alt: "Fresh Canadian carrots", isPlaceholder: true },
    caption: "Fresh carrots — cold-chain packed for export",
    facility: "Produce",
  },
  {
    id: "produce-05",
    image: { src: flickr("broccoli,fresh,canada", 335, 800, 800), alt: "Fresh Canadian broccoli", isPlaceholder: true },
    caption: "Broccoli — GCC phytosanitary certified",
    facility: "Produce",
  },
  {
    id: "produce-06",
    image: { src: flickr("fruit,packing,crate,export", 336, 1200, 800), alt: "Fruit being packed in export crates", isPlaceholder: true },
    caption: "Ventilated export crates — GCC import ready",
    facility: "Produce",
  },

  /* ── Facilities ─────────────────────────────────────────────────────── */
  {
    id: "facility-01",
    image: { src: flickr("cold,storage,warehouse,canada", 341, 1200, 800), alt: "Maple Fresh cold storage warehouse", isPlaceholder: true },
    caption: "Cold storage — temperature-controlled logistics hub",
    facility: "Facilities",
  },
  {
    id: "facility-02",
    image: { src: flickr("shipping,container,port,canada", 342, 1200, 800), alt: "Shipping containers at Canadian port", isPlaceholder: true },
    caption: "Port operations — GCC-bound refrigerated containers",
    facility: "Facilities",
  },
  {
    id: "facility-03",
    image: { src: flickr("food,inspection,quality,lab", 343, 1200, 800), alt: "Food quality inspection lab", isPlaceholder: true },
    caption: "CFIA quality inspection — every batch before shipment",
    facility: "Facilities",
  },
  {
    id: "facility-04",
    image: { src: flickr("logistics,truck,refrigerated", 344, 1200, 800), alt: "Refrigerated logistics truck", isPlaceholder: true },
    caption: "Refrigerated transport — farm to port cold chain",
    facility: "Facilities",
  },
  {
    id: "facility-05",
    image: { src: flickr("export,shipping,documentation", 345, 1200, 800), alt: "Shipping and export documentation", isPlaceholder: true },
    caption: "Export documentation — import-ready for every GCC market",
    facility: "Facilities",
  },
];
