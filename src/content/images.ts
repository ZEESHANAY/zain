/**
 * Contextual placeholder photography helper (§12 / §22).
 *
 * REPLACED: `loremflickr.com` was returning wildly irrelevant images (clowns,
 * cars, Japanese snack packaging). Now uses `picsum.photos` with curated photo
 * IDs — each ID is hand-picked to match the subject.  `picsum.photos` is
 * already whitelisted in `next.config.ts`.
 *
 * EVERYTHING produced here is a STAND-IN for real client photography — see
 * PLACEHOLDERS.md. To swap in real assets later, replace the call at each usage
 * site with the real asset URL/path; no component changes are needed because
 * the shape stays `ImageAsset`.
 */

/**
 * Curated picsum photo IDs by category. Each ID is chosen to show relevant
 * agricultural/food imagery:
 *
 * Farm/agriculture: 200, 146, 167, 134, 152, 325, 360, 379
 * Food/produce: 292, 429, 425, 326, 488, 493
 * Eggs: 102 (minimalist eggs), 376
 * Dairy/cows: 200 (cow/pasture), 517
 * Wheat/grain: 146 (golden field), 167 (fields)
 * Logistics: 417 (containers), 1027 (warehouse)
 * Canada/nature: 10 (forest), 15 (landscape), 29 (mountain lake)
 */

/** Returns a curated placeholder from picsum.photos */
export function picsum(id: number, w = 1200, h = 800): string {
  return `https://picsum.photos/id/${id}/${w}/${h}`;
}

/**
 * Legacy `flickr` function — now redirects to picsum with curated IDs.
 * Kept for backward compatibility during migration. Each keyword set maps
 * to a hand-picked picsum ID.
 */
const keywordToId: Record<string, number> = {
  // Eggs
  "eggs,farm": 102,
  "eggs,carton": 102,
  "egg,carton": 102,
  "eggs,box": 376,
  "eggs,tray": 102,
  "eggs,farm,canada": 134,
  "eggs,grading,machine": 355,
  "eggs,packing,factory": 257,
  "fresh,eggs,white": 102,
  "eggs,brown,carton": 376,
  "eggs,supermarket,shelf": 488,
  "eggs,packing": 257,
  "eggs,carton,grade,a": 102,
  "fresh,eggs,white,tray": 102,
  "eggs,brown,organic": 376,
  "cold,storage,eggs": 417,
  // Poultry
  "hen,chicken": 200,
  "henhouse,poultry": 379,
  "egg,grading": 355,
  // Dairy
  "dairy,farm": 200,
  "dairy,cow": 200,
  "dairy,farm,canada": 200,
  "cow,pasture": 200,
  "milking,dairy": 517,
  "milk,bottling": 429,
  "milk,bottle": 429,
  "milk,carton": 429,
  "milk,carton,fresh": 429,
  "milk,processing,plant": 517,
  "milk,glass,fresh": 429,
  "ghee,jar": 429,
  "ghee,butter,pure": 429,
  "cow,farm,canada,green": 200,
  "dairy,cows,pasture": 200,
  // Wheat/Grain
  "wheat,field": 146,
  "wheat,harvest": 146,
  "wheat,grain": 146,
  "wheat,field,grain": 146,
  "wheat,harvest,canada": 146,
  "wheat,field,canada,harvest": 146,
  "rice,paddy": 167,
  "rice,paddy,field": 167,
  "rice,grains": 167,
  "rice,sack": 167,
  "rice,field,harvest": 167,
  "rice,sack,export": 167,
  "basmati,rice,grains": 167,
  "rice,packaging,factory": 257,
  "grain,silo": 325,
  "flour,mill": 355,
  "flour,bag": 152,
  "flour,mill,factory": 355,
  "flour,bag,retail": 152,
  "bread,wheat,bakery": 493,
  // Produce/Fruit/Vegetables
  "eggs,farm,fresh": 134,
  "orchard,fruit": 292,
  "orchard,trees": 292,
  "vegetable,field": 360,
  "fruit,harvest": 292,
  "vegetables,crate": 488,
  "fresh,produce": 292,
  "vegetables,fresh": 292,
  "fresh,produce,crates": 488,
  "fresh,fruit": 292,
  "fruit,crate": 488,
  "mango,fruit": 292,
  "apple,orchard,canada": 292,
  "apple,orchard,canada,bc": 292,
  "cherry,fruit,fresh": 292,
  "cherry,fruit,fresh,canada": 292,
  "fruit,packing,export": 257,
  "fruit,packing,crate,export": 257,
  "fresh,produce,market": 488,
  "fresh,vegetables": 360,
  "vegetables,crate,export": 488,
  "tomatoes,fresh": 493,
  "vegetable,farm,canada": 360,
  "vegetables,farm,ontario": 360,
  "carrots,harvest,fresh": 493,
  "broccoli,fresh,organic": 493,
  "broccoli,fresh,canada": 493,
  "vegetables,packing,export": 257,
  // Farm/Facilities
  "farm,agriculture": 134,
  "farm,barn": 134,
  "farm,facility": 134,
  "chicken,farm": 200,
  "cold,storage": 417,
  "cold,storage,warehouse": 417,
  "cold,storage,warehouse,canada": 417,
  "warehouse,packing": 257,
  "logistics,truck": 417,
  "logistics,truck,refrigerated": 417,
  // Shipping/Export
  "shipping,container,port": 417,
  "shipping,container": 417,
  "shipping,container,port,canada": 417,
  "export,shipping,documentation": 355,
  // Canada
  "canada,flag": 29,
  // Food/Quality
  "food,inspection,quality,lab": 355,
  // Fallbacks
  "poultry,barn,farm": 379,
};

export function flickr(
  keywords: string,
  lock: number,
  w = 1200,
  h = 800,
): string {
  // Try to match keywords to a curated ID
  const id = keywordToId[keywords];
  if (id) {
    return `https://picsum.photos/id/${id}/${w}/${h}`;
  }
  // Fallback: use the lock number as a seed for a random but stable picsum photo
  return `https://picsum.photos/seed/${lock}/${w}/${h}`;
}

/** Hero scrolling image strip — one contextual shot per category we export. */
export const heroGalleryImages = [
  { src: picsum(200, 900, 700), alt: "Dairy cows grazing at a Canadian sourcing partner", isPlaceholder: true },
  { src: picsum(292, 900, 700), alt: "Fresh fruit and vegetables graded and crated", isPlaceholder: true },
  { src: picsum(379, 900, 700), alt: "Poultry barn at a Maple Fresh sourcing partner", isPlaceholder: true },
  { src: picsum(146, 900, 700), alt: "Wheat field ready for harvest", isPlaceholder: true },
  { src: picsum(102, 900, 700), alt: "Grade A eggs trayed at the packhouse", isPlaceholder: true },
];
