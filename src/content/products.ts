import type { ProductCategory } from "./types";
import { flickr } from "./images";

/**
 * §9.3 Products — sellable SKU categories.
 *
 * Imagery is contextual placeholder photography (§12/§22) keyed to each
 * product's literal subject. `status` is retained as internal data (drives
 * CTA routing per §3) but is NEVER rendered as a visible "planned/pending"
 * label — planned categories get the same confident treatment as live ones.
 * `description` and `longDescription` are rich copy added per §9.8 content
 * density requirements.
 */
export const productCategories: ProductCategory[] = [
  {
    slug: "table-eggs",
    name: "Table Eggs",
    shortName: "Eggs",
    status: "live",
    description:
      "Grade-A Canadian table eggs — graded, candled, and packed to GCC import standards, shipped directly to Dubai and across the Gulf.",
    longDescription:
      "Maple Fresh's table eggs are sourced exclusively from Canadian farms that operate under the Canadian Food Inspection Agency (CFIA) framework. Every batch is candled and graded to Grade A before packaging, ensuring the highest shell integrity, yolk quality, and internal freshness standards that Gulf retailers and HORECA operators demand.\n\nWe supply in 12-pack retail cartons, 30-pack shelf-ready cartons, and bulk HORECA trays — all under a cold-chain-controlled logistics process from farm gate to Dubai port. Our packaging meets GCC import labelling requirements out of the box, reducing documentation overhead for your procurement team.\n\nWith 40M eggs per year in supply capacity and active shipping to UAE, KSA, Kuwait, Oman, Bahrain, and Qatar, Maple Fresh is the only Canadian-owned source in the market built specifically for the GCC egg import corridor.",
    heroImage: {
      src: flickr("eggs,carton", 201, 1400, 1100),
      alt: "Fresh table eggs in a carton",
      isPlaceholder: true,
    },
    packshotImages: [
      { src: flickr("egg,carton", 202, 900, 900), alt: "30-pack egg carton", isPlaceholder: true },
      { src: flickr("eggs,box", 203, 900, 900), alt: "12-pack egg carton", isPlaceholder: true },
      { src: flickr("eggs,tray", 204, 900, 900), alt: "Bulk egg tray packaging", isPlaceholder: true },
    ],
    galleryImages: [
      { src: flickr("eggs,farm,canada", 205, 1200, 800), alt: "Canadian egg farm facility", isPlaceholder: true },
      { src: flickr("eggs,grading,machine", 206, 1200, 800), alt: "Egg grading process", isPlaceholder: true },
      { src: flickr("eggs,packing,factory", 207, 1200, 800), alt: "Eggs being packed for export", isPlaceholder: true },
      { src: flickr("fresh,eggs,white", 208, 900, 900), alt: "Grade A white table eggs", isPlaceholder: true },
      { src: flickr("eggs,brown,carton", 209, 900, 900), alt: "Grade A brown table eggs", isPlaceholder: true },
      { src: flickr("eggs,supermarket,shelf", 210, 1200, 800), alt: "Maple Fresh eggs on a Gulf market shelf", isPlaceholder: true },
    ],
    skus: [
      { name: "Large White, 12-pack" },
      { name: "Large White, 30-pack" },
      { name: "Extra Large, 30-pack" },
      { name: "Bulk tray, HORECA" },
    ],
    specs: [
      { label: "Grade", value: "Grade A (CFIA)" },
      { label: "Packaging sizes", value: "12 / 30-pack, bulk tray" },
      { label: "Format", value: "White & brown, table grade" },
      { label: "Supply capacity", value: "40M eggs / year" },
      { label: "Active markets", value: "UAE, KSA, Kuwait, Oman, Bahrain, Qatar" },
      { label: "Shelf life", value: "28–35 days from pack date" },
      { label: "Cold chain", value: "Full cold-chain from farm to port" },
      { label: "Certification", value: "CFIA certified, Halal-compliant" },
    ],
    sourcedFromBusinessSlug: "eggs",
  },
  {
    slug: "milk-dairy",
    name: "Milk & Dairy",
    shortName: "Dairy",
    status: "live",
    description:
      "Fresh Canadian milk and premium dairy products — sourced from licensed farms and processed to international food safety standards for the GCC market.",
    longDescription:
      "Maple Fresh Dairy brings the clean, cold-climate quality of Canadian milk to Gulf consumers. Our milk is sourced from licensed Canadian dairy farms operating under the Dairy Farmers of Canada quality program, then processed at federally inspected facilities before being packed and shipped.\n\nOur current range covers whole fresh milk in 1L cartons and premium clarified butter (ghee) in 500g tubs — both packaged to meet GCC retail and HORECA requirements. Maple Fresh ghee is made from 100% Canadian cream and carries no vegetable oil additives, a distinction that resonates strongly with quality-focused buyers in the UAE and Saudi Arabia.\n\nWith 12 million litres of annual capacity and cold-chain logistics already established through our egg export corridor, dairy expansion into the GCC is a natural progression for Maple Fresh Foods.",
    heroImage: {
      src: flickr("milk,bottle", 211, 1400, 1100),
      alt: "Fresh milk and dairy products",
      isPlaceholder: true,
    },
    packshotImages: [
      { src: flickr("milk,carton", 212, 900, 900), alt: "Milk carton", isPlaceholder: true },
      { src: flickr("ghee,jar", 213, 900, 900), alt: "Ghee tub", isPlaceholder: true },
    ],
    galleryImages: [
      { src: flickr("dairy,farm,canada", 214, 1200, 800), alt: "Canadian dairy farm", isPlaceholder: true },
      { src: flickr("milk,processing,plant", 215, 1200, 800), alt: "Milk processing facility", isPlaceholder: true },
      { src: flickr("ghee,butter,pure", 216, 900, 900), alt: "Pure Canadian ghee", isPlaceholder: true },
      { src: flickr("milk,glass,fresh", 217, 900, 900), alt: "Fresh cold milk", isPlaceholder: true },
    ],
    skus: [
      { name: "Whole milk, 1L carton" },
      { name: "Ghee (clarified butter), 500g tub" },
    ],
    specs: [
      { label: "Range", value: "Fresh milk, ghee" },
      { label: "Packaging", value: "1L carton, 500g tub" },
      { label: "Dairy capacity", value: "12M litres / year" },
      { label: "Milk source", value: "Dairy Farmers of Canada licensed farms" },
      { label: "Processing", value: "Federally inspected facilities" },
      { label: "Certification", value: "CFIA certified, Halal-compliant" },
    ],
    sourcedFromBusinessSlug: "dairy",
  },
  {
    slug: "rice",
    name: "Rice",
    shortName: "Rice",
    status: "planned",
    description:
      "Long-grain and basmati rice sourced from premium Canadian and North American farms — export-graded for the GCC retail and food service market.",
    longDescription:
      "Maple Fresh Grains is expanding its portfolio into rice — a staple commodity with strong, consistent demand across all six of our active GCC markets. We are building relationships with Canadian and North American rice producers to secure long-grain white rice and basmati varieties that meet the quality expectations of Gulf consumers and supermarket buyers.\n\nOur rice range will be available in retail bags sized for consumer shelves and in bulk export sacks for distribution and food manufacturing customers. Packaging will comply with GCC labelling requirements, and documentation will be prepared shipment-by-shipment to ensure a smooth customs and port clearance process.\n\nIf you have a rice sourcing requirement in the GCC, we encourage you to register your interest now — our team is actively working on supply chain and lead times.",
    heroImage: {
      src: flickr("rice,paddy", 221, 1400, 1100),
      alt: "Rice grains and paddy field",
      isPlaceholder: true,
    },
    packshotImages: [
      { src: flickr("rice,grains", 222, 900, 900), alt: "Rice grains", isPlaceholder: true },
      { src: flickr("rice,sack", 223, 900, 900), alt: "Rice packaging", isPlaceholder: true },
    ],
    galleryImages: [
      { src: flickr("rice,field,harvest", 224, 1200, 800), alt: "Rice field at harvest", isPlaceholder: true },
      { src: flickr("basmati,rice,grains", 225, 900, 900), alt: "Premium basmati rice", isPlaceholder: true },
      { src: flickr("rice,packaging,factory", 226, 1200, 800), alt: "Rice packaging process", isPlaceholder: true },
    ],
    skus: [
      { name: "Long-grain white rice" },
      { name: "Basmati rice" },
    ],
    specs: [
      { label: "Range", value: "Long-grain, basmati" },
      { label: "Packaging", value: "Retail bags & bulk export sacks" },
      { label: "Markets", value: "All 6 GCC markets" },
      { label: "Labelling", value: "GCC-compliant packaging" },
    ],
    sourcedFromBusinessSlug: "grains",
  },
  {
    slug: "wheat-flour",
    name: "Wheat & Flour",
    shortName: "Wheat",
    status: "planned",
    description:
      "All-purpose and whole wheat flour milled from premium Canadian wheat — Canada's most exported agricultural commodity, now offered directly to the GCC.",
    longDescription:
      "Canada is one of the world's top wheat exporters, and Maple Fresh Grains is building the supply chain to bring that premium Canadian wheat and milled flour directly to GCC buyers — cutting out intermediary supply chains and offering full traceability from Canadian farm to Gulf shelf.\n\nOur wheat and flour range will cover all-purpose wheat flour for retail and food service, and whole wheat flour for health-conscious consumer segments. Packaging will be available in retail bags for supermarkets and in bulk export quantities for industrial food manufacturers and bakeries operating across the GCC.\n\nCanadian wheat is globally recognised for its high protein content and superior baking characteristics. If you are a flour importer or food manufacturer in the Gulf, reach out now to discuss your volume requirements and timeline.",
    heroImage: {
      src: flickr("wheat,field", 231, 1400, 1100),
      alt: "Wheat field ready for harvest",
      isPlaceholder: true,
    },
    packshotImages: [
      { src: flickr("flour,bag", 232, 900, 900), alt: "Flour packaging", isPlaceholder: true },
      { src: flickr("wheat,grain", 233, 900, 900), alt: "Wheat grain", isPlaceholder: true },
    ],
    galleryImages: [
      { src: flickr("wheat,harvest,canada", 234, 1200, 800), alt: "Canadian wheat harvest", isPlaceholder: true },
      { src: flickr("flour,mill,factory", 235, 1200, 800), alt: "Flour milling facility", isPlaceholder: true },
      { src: flickr("bread,wheat,bakery", 236, 900, 900), alt: "Baked goods made from Canadian flour", isPlaceholder: true },
    ],
    skus: [
      { name: "All-purpose wheat flour" },
      { name: "Whole wheat flour" },
    ],
    specs: [
      { label: "Range", value: "All-purpose, whole wheat" },
      { label: "Packaging", value: "Retail bags & bulk export" },
      { label: "Origin", value: "Canadian premium wheat" },
      { label: "Protein content", value: "High (superior baking grade)" },
    ],
    sourcedFromBusinessSlug: "grains",
  },
  {
    slug: "fruits",
    name: "Fruits",
    shortName: "Fruits",
    status: "planned",
    description:
      "Export-grade fresh fruit sourced from Canadian and North American farms — packed to GCC import standards and shipped with full cold-chain integrity.",
    longDescription:
      "Maple Fresh Produce is entering the fresh fruit export space to serve the growing demand for high-quality, traceable produce across the GCC. We are sourcing seasonal export-grade fruit from Canadian and North American growing regions — apples, cherries, and stone fruit from British Columbia and Ontario, as well as export-grade tropical varieties processed through Canadian facilities.\n\nAll fruit in our range is packed in ventilated export crates that comply with GCC phytosanitary requirements. Cold-chain handling is maintained from the source packing house through to the destination port, preserving freshness and minimising wastage throughout the supply chain.\n\nMaple Fresh's existing logistics and documentation infrastructure — already proven through our egg export corridor — gives us a strong foundation to deliver fruit reliably and on schedule. Enquire now to discuss seasonal availability and volume commitments.",
    heroImage: {
      src: flickr("fresh,fruit", 241, 1400, 1100),
      alt: "Assortment of fresh fruit",
      isPlaceholder: true,
    },
    packshotImages: [
      { src: flickr("fruit,crate", 242, 900, 900), alt: "Fruit harvest crate", isPlaceholder: true },
      { src: flickr("mango,fruit", 243, 900, 900), alt: "Fresh mangoes", isPlaceholder: true },
    ],
    galleryImages: [
      { src: flickr("apple,orchard,canada", 244, 1200, 800), alt: "Canadian apple orchard", isPlaceholder: true },
      { src: flickr("cherry,fruit,fresh", 245, 900, 900), alt: "Fresh Canadian cherries", isPlaceholder: true },
      { src: flickr("fruit,packing,export", 246, 1200, 800), alt: "Fruit being packed for export", isPlaceholder: true },
      { src: flickr("fresh,produce,market", 247, 900, 900), alt: "Fresh produce at market", isPlaceholder: true },
    ],
    skus: [
      { name: "Seasonal fresh fruit (BC / Ontario origin)" },
      { name: "Export-grade apples" },
      { name: "Export-grade cherries" },
    ],
    specs: [
      { label: "Range", value: "Seasonal, export-grade" },
      { label: "Packaging", value: "Ventilated export crates" },
      { label: "Cold chain", value: "Full cold-chain from packing house" },
      { label: "Compliance", value: "GCC phytosanitary requirements" },
    ],
    sourcedFromBusinessSlug: "produce",
  },
  {
    slug: "vegetables",
    name: "Vegetables",
    shortName: "Vegetables",
    status: "planned",
    description:
      "Fresh export-grade vegetables sourced from Canadian growing regions — meeting GCC import phytosanitary standards with full cold-chain traceability.",
    longDescription:
      "Maple Fresh Produce is developing a fresh vegetable export programme targeting the GCC retail and HORECA segments. Canadian growing regions — particularly Ontario, Quebec, and the Prairie provinces — produce world-class root vegetables, brassicas, and alliums that are well-suited to the Gulf's premium produce market.\n\nOur planned vegetable range will include root crops (carrots, potatoes), brassicas (broccoli, cauliflower), and alliums (onions, garlic), all packed in ventilated export crates with phytosanitary certificates that meet GCC customs requirements. We apply the same cold-chain rigour and import-ready documentation process that we have already proven through our egg export corridor.\n\nThe GCC vegetable import market is one of the highest-value in the world — and Canadian provenance is an increasingly strong quality signal for Gulf buyers. Register your interest today and our team will follow up with seasonal availability and pricing.",
    heroImage: {
      src: flickr("fresh,vegetables", 251, 1400, 1100),
      alt: "Assortment of fresh vegetables",
      isPlaceholder: true,
    },
    packshotImages: [
      { src: flickr("vegetables,crate", 252, 900, 900), alt: "Vegetable harvest crate", isPlaceholder: true },
      { src: flickr("tomatoes,fresh", 253, 900, 900), alt: "Fresh tomatoes", isPlaceholder: true },
    ],
    galleryImages: [
      { src: flickr("vegetable,farm,canada", 254, 1200, 800), alt: "Canadian vegetable farm", isPlaceholder: true },
      { src: flickr("carrots,harvest,fresh", 255, 900, 900), alt: "Fresh Canadian carrots", isPlaceholder: true },
      { src: flickr("broccoli,fresh,organic", 256, 900, 900), alt: "Fresh broccoli", isPlaceholder: true },
      { src: flickr("vegetables,packing,export", 257, 1200, 800), alt: "Vegetables being packed for export", isPlaceholder: true },
    ],
    skus: [
      { name: "Root vegetables (carrots, potatoes)" },
      { name: "Brassicas (broccoli, cauliflower)" },
      { name: "Alliums (onions, garlic)" },
    ],
    specs: [
      { label: "Range", value: "Root crops, brassicas, alliums" },
      { label: "Packaging", value: "Ventilated export crates" },
      { label: "Compliance", value: "GCC phytosanitary certificates" },
      { label: "Cold chain", value: "Source to destination port" },
    ],
    sourcedFromBusinessSlug: "produce",
  },
];

export function getProductBySlug(slug: string) {
  return productCategories.find((p) => p.slug === slug);
}
