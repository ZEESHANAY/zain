# Product Requirements Document
## Maple Fresh Foods — Website

| | |
|---|---|
| **Project** | maplefreshfoods.com |
| **Reference sites (client-provided)** | freshloadexim.com · meridianpf.com · bidfoodme.com |
| **IA/sitemap benchmark (client-provided)** | islamabadgroup.com |
| **Prepared by** | [Your name] |
| **Date** | July 12, 2026 |
| **Version** | 4.0 — Final consolidated PRD: named 3D components + full page-by-page specs |
| **Status** | Awaiting: logo file, real/capacity figures, packaging renders, farm photography, certification documents |

---

## 1. Executive Summary

Maple Fresh Foods is a new food-export brand selling eggs — expanding toward dairy, rice, wheat, fruits, and vegetables — into Dubai and wider GCC markets, positioned as a Canadian-owned company to build the trust that matters most in that market.

This PRD combines three client-given references into one build spec:
1. **Freshload Exim, Meridian PF, Bidfood ME** — the visual/content pattern (hero → trust narrative → stats → segments → product showcase → credibility signals → CTA → blog → footer)
2. **Islamabad Group of Companies** — the structural depth (multi-tier About / Businesses / Products / Export / News / Careers nav)
3. **21st.dev / Aceternity component library** — the specific 3D motion components used to execute the animation spec, rather than generic descriptions

Every page in the sitemap is specified below (§9), not just the homepage, and every "3D animation" reference in the motion spec (§17) points to a named, real, installable component (§14) rather than an abstract effect.

---

## 2. Reference Site Benchmarking

| Element | Freshload Exim | Meridian PF | Bidfood ME | Applied to Maple Fresh Foods |
|---|---|---|---|---|
| Hero | Headline + CTA + layered floating product imagery, "25+ years" badge overlaid on image | Headline + intro paragraph + product image (rotating slider) | Full-bleed image + "Who We Are" text overlay | Headline + CTA + 3D-tilted product imagery (§14) + Canadian trust badge overlay |
| Trust narrative | Short "trusted partner" paragraph | Long-form "Who We Are?" + "Why [Company]?" copy blocks | Concise "Who We Are" with scale numbers embedded in the sentence itself | "Who We Are" block leading with the Canadian-registration story, Meridian-length depth |
| Scale stats | 4-stat row: partners, varieties, turnaround time, on-time % | Not a dedicated stat row — numbers folded into body copy | Numbers stated in prose (13 distribution centers, 1M+ deliveries, 15,000+ customers) | Dedicated 4-stat animated row (§11) |
| Business segments | 6 icon-tile services (Supply Chain, Import/Export, Distribution, Cold Chain, HORECA, Private Label) | Not present as a discrete section | Not present as a discrete section | Icon-tile pattern for homepage "Our Businesses" (§8.6) |
| Product showcase | Horizontal packshot carousel (onion, mango, coconut, etc.) + separate "Egg" tile | Category blocks (Rice / Cooking Oil / Dairy / Snacks / Spices), each with named SKUs + "View All" | Interactive catalogue viewers (iPaper flipbooks) per category/market | Category-block pattern for "Our Products" (§8.7), 3D-tilt cards (§14) |
| Credibility signals | Testimonials carousel (named clients, quoted) | Downloadable Company Profile PDF | Certification badges in footer (ISO 14001, Food Safety, EcoVadis, ESG) | All three, phased — certifications at launch → testimonials once real → Company Profile PDF as sales asset |
| Mission/Vision | Not present | Dedicated Mission + Vision statements | Not present as a section | Own About sub-page (§9.1) |
| CTA banners | "Let's grow together" banner mid-page | "Join Hands with Meridian PF" banner | "Become a Supplier" / "Order Now" CTAs | One CTA banner pre-footer: "Partner with a Canadian-owned food house" |
| Blog/News | 3-card latest-articles section | 3-card latest-articles section | Dedicated News section | Top-level News nav item (§7), matching Islamabad Group's structure |
| Nav depth | Flat, single-level | Flat, single-level | Flat, single-level | Multi-tier, Islamabad-Group-style (§7) — deliberately deeper, to read as a larger, multi-division company |
| Ordering | "Buy Now" → external store subdomain | "myBidfood" full e-distribution platform | — | Out of scope for launch; Phase 2/3 consideration |

---

## 3. Brand Strategy & Positioning

- **Umbrella "Foods" structure.** One parent company, so Eggs today and Dairy/Grains/Produce later live under one already-credible site rather than requiring rebrands.
- **Canadian identity is the central trust lever.** None of the three Dubai benchmark sites make an ownership-country claim — this is Maple Fresh's specific edge in a market where food-safety provenance matters. Every design decision should be filtered through: *does this make the "Canadian company" claim feel more real?* Once registration is complete, treat it as a visible credential — not just copy.
- **"Complete range" perception vs. current reality.** Categories actively sold (Eggs, soon Dairy) get full product pages and quote paths with real photography. Categories on the roadmap (Rice, Wheat, Fruits, Vegetables) appear as strong Products entries with named SKUs where possible, routed to a general inquiry rather than a live quote form, until they're actually available.

---

## 4. Goals & Objectives

| # | Goal |
|---|---|
| G1 | Match the structural credibility of Freshload/Meridian/Bidfood on content and visual pattern |
| G2 | Read as a larger, more established multi-division company than any of the three Dubai references, via the deeper Islamabad-Group-style nav |
| G3 | Make Canadian ownership the standout trust differentiator none of the three Dubai references have |
| G4 | Ship a category-based product showcase that scales cleanly as Dairy/Grains/Produce go live |
| G5 | Use real farm/production photography as a second differentiator |
| G6 | Build a stat/scale-numbers section that's accurate and defensible |
| G7 | Execute the motion design with proven, named, lightweight 3D components rather than a custom WebGL build |
| G8 | Give every page in the sitemap — not just the homepage — a complete, buildable spec |

---

## 5. Target Audience

- **Primary:** Dubai/UAE and wider GCC importers, distributors, supermarket chains, HORECA/hospitality procurement buying eggs and (soon) dairy in bulk
- **Secondary:** Future buyers for rice, wheat, fruit, vegetables once those lines go live
- **Tertiary:** Canadian-side partners/investors evaluating the brand's credibility during registration/setup

---

## 6. Product & Category Scope

| Category | Status | Site treatment |
|---|---|---|
| Eggs | Live — packaging design in progress | Full product page under Products, real packaging render once ready, quote CTA |
| Dairy (milk, ghee) | In development — AI-assisted carton design underway | Full product page, launches with placeholder-to-real packaging swap when assets land |
| Rice | Planned | Products entry — imagery + named SKUs where possible, general inquiry CTA |
| Wheat | Planned | Same as rice |
| Fruits | Planned | Same as rice |
| Vegetables | Planned | Same as rice |

---

## 7. Information Architecture / Sitemap

Modeled on Islamabad Group of Companies — a deep, multi-tier nav (About → 6 sub-pages, Businesses → 5 units, Products → 6 items, standalone Export, News → 3, Careers → 4, Contact).

```
Home
├── About
│   ├── Who We Are
│   ├── Our Story              (founding + Canadian registration narrative)
│   ├── Management Team
│   ├── Mission & Vision
│   ├── Quality Standards
│   └── Why Canadian-Owned Matters
├── Businesses                 (operating units — mirrors Islamabad's Farms/Feeds/Eggs/Wanda/Hatcheries)
│   ├── Maple Fresh Eggs
│   ├── Maple Fresh Dairy
│   ├── Maple Fresh Grains
│   ├── Maple Fresh Produce
│   └── Our Farms              (sourcing/production facilities)
├── Products                   (sellable SKU categories — mirrors Islamabad's 6-item product menu)
│   ├── Table Eggs
│   ├── Milk & Dairy
│   ├── Rice
│   ├── Wheat & Flour
│   ├── Fruits
│   └── Vegetables
├── Export                     (markets served — Dubai/UAE now, GCC as it expands)
├── News
│   ├── News & Articles
│   ├── Press Releases
│   └── Media Gallery
├── Careers
│   ├── Careers at Maple Fresh Foods
│   ├── Why Join Us?
│   ├── Job Openings
│   └── Apply Now
└── Contact
```

**Businesses vs. Products — why both exist.** *Businesses* describes what Maple Fresh Foods operates/sources (facilities, categories, "Our Farms"), while *Products* describes what a buyer can actually order (named SKUs). Keeping these as two separate nav sections is what makes the site feel like a multi-division company rather than a single product list.

**Where the trust content lives.** Certifications, mission/vision, and the Canadian-ownership story live as pages under **About**, consistent with how Islamabad Group folds Quality Standards and R&D under About rather than giving them their own top-level menus.

---

## 8. Homepage — Section-by-Section Blueprint

**8.1 Utility bar** — phone/email, collapses on scroll

**8.2 Sticky nav** — logo, primary links (About / Businesses / Products / Export / News / Careers / Contact), a persistent "Request a Quote" CTA button

**8.3 Hero** — headline + subcopy + CTA ("Discover more"), product imagery presented via the **Container Scroll Animation** 3D component (§14.1) so it tilts into place as the user scrolls in, Canadian trust badge visible in the hero itself

**8.4 "Who We Are"** — trust narrative leading with the Canadian-registration story, paired with a single strong image, linking to About → Who We Are (§9.1)

**8.5 Scale stats row** — 4 stats, animated count-up: years in operation, egg supply volume/capacity, dairy volume/capacity once live, on-time delivery rate (see §11 for figure guidance)

**8.6 Our Businesses** — icon-tile row (Freshload's 6-tile pattern), mirroring the Businesses nav: Maple Fresh Eggs · Maple Fresh Dairy · Maple Fresh Grains · Maple Fresh Produce · Our Farms · Cold Chain & Logistics — each tile links to its Businesses sub-page (§9.2)

**8.7 Our Products** — Meridian-style category blocks, each card using the **3D Card Effect** component (§14.3) on hover:
- **Table Eggs** — packshot grid, "View All" → Products → Table Eggs (§9.3)
- **Milk & Dairy** — same pattern, activates when packaging lands
- **Rice / Wheat & Flour / Fruits / Vegetables** — named SKUs where possible

**8.8 Our Farms** — differentiator section: real farm/production photography + short authenticity narrative, linking through to Businesses → Our Farms (§9.2)

**8.9 What Sets Us Apart** — bullet block, one bullet explicitly framed around Canadian ownership/standards

**8.10 Certifications & Standards** — badge row. Until real certification documents exist, omit this section entirely rather than showing it with "pending"/"placeholder" labels — an empty trust section with a visible "pending" badge undermines the exact trust the section exists to build (see §9.8's badge rule, which applies here too). Add the row in once real certifications are issued.

**8.11 Testimonials** — carousel using the **Animated Testimonials** component (§14.4), added once real client quotes exist

**8.12 CTA banner** — "Partner with a Canadian-owned food house"

**8.13 News teaser** — 3 latest articles, linking to News (§9.5)

**8.14 Footer** — Businesses links, Products links, About/Corporate links, contact, certification badges, social links (Instagram, Facebook, LinkedIn, TikTok, WhatsApp — see §9.7 for WhatsApp's second role as a direct contact channel), Company Profile PDF download

---

## 9. All Pages — Detailed Specifications

### 9.1 About (6 pages)

| Page | Structure & content |
|---|---|
| **Who We Are** | Full-width banner (facility or product image) → company narrative (origin, umbrella "Foods" structure, Canadian registration, leadership intro) → supporting stat strip (reuses §8.5 figures) → CTA to Businesses |
| **Our Story** | Timeline layout: founding → Canadian registration milestone → first export shipment → current state. Real photos where available; clean timeline markers otherwise |
| **Management Team** | Grid of leadership cards: photo, name, title, 1–2 line bio; optional LinkedIn links |
| **Mission & Vision** | Two large statement blocks (Meridian pattern), paired with a strong lifestyle/product image |
| **Quality Standards** | Certification badges/documents (ties to §8.10) → standards explanation → downloadable Company Profile PDF link (§22) |
| **Why Canadian-Owned Matters** | The full trust argument: registration details, what Canadian food-safety standards mean for a buyer, any compliance framing. This is the deep version of what the homepage hero badge (§8.3) and "What Sets Us Apart" (§8.9) only tease |

### 9.2 Businesses (5 pages)

| Page | Structure & content |
|---|---|
| **Maple Fresh Eggs / Dairy / Grains / Produce** *(repeatable template, one page each)* | Full six-section page — see §9.8 for the exact structure, benchmarked directly to Islamabad Group's real per-unit pages. Applies identically to planned units (Grains, Produce) — see §9.8's rule on planned-category treatment |
| **Our Farms** | Facility photo gallery, presented with the **Sticky Scroll Reveal** component (§14.5) — photo pins while the sourcing/process story scrolls alongside it → links to Quality Standards. This is the primary differentiator page (§12), and the richest photography on the site — see §9.8 |

### 9.3 Products (6 pages)

| Page | Structure & content |
|---|---|
| **Table Eggs / Milk & Dairy** *(live)* | Same six-section template as §9.8, adapted: hero packshot, full specs (packaging sizes, grade, shelf life — pending real data), "Sourced from our farms" credit linking to Our Farms, "Request a Quote" CTA |
| **Rice / Wheat & Flour / Fruits / Vegetables** *(planned)* | Same six-section template as §9.8 — full page, not a thin placeholder — with named SKUs where possible and a general inquiry CTA rather than a live quote form, per §3. See §9.8's rule against visible "planned"/"placeholder" badges |

### 9.4 Export

Markets-served section (visual map — Dubai/UAE now, expandable to GCC) → trade & logistics capability description → export documentation/compliance mentions → general export inquiry CTA. Structured so it can grow into a Bidfood-style per-country "Presence" pattern later without an IA change.

### 9.5 News (3 pages + article template)

| Page | Structure & content |
|---|---|
| **News & Articles** | Filterable card grid, pagination, SEO-targeted at Dubai/GCC food-import search terms (§21) |
| **Press Releases** | Simpler list format — date, title, downloadable PDF where relevant |
| **Media Gallery** | Photo/video grid — can double up with real farm photography uploaded via the admin panel (§16) |
| *Individual article template* | Hero image, body copy, related-articles module |

### 9.6 Careers (4 pages)

| Page | Structure & content |
|---|---|
| **Careers at Maple Fresh Foods** | Landing page — culture overview, link to openings |
| **Why Join Us?** | Culture/benefits content |
| **Job Openings** | Filterable list (department, location) |
| **Apply Now** | Application form with resume upload; can be a single step at launch, expandable to multi-step later |

Can launch as one lightweight combined page and split into the full four once real hiring need exists.

### 9.7 Contact

Address, phone, email → interactive map → contact form routed by inquiry type (general / quote / careers / press) → social links: Instagram, Facebook, LinkedIn, TikTok, WhatsApp. WhatsApp does double duty here — link to it as a social channel, and also consider a small floating click-to-chat WhatsApp button available sitewide (not just on Contact), since it's a high-relevance direct-contact channel for Dubai/GCC B2B buyers specifically.

### 9.8 Businesses & Products Page Template — benchmarked to Islamabad Group's real per-unit pages

Every Businesses page (§9.2) and every Products page (§9.3) follows this six-section structure, modeled directly on `islamabadgroup.com/islamabad-feeds/` — a good real-world example of what a single business-unit page should actually contain: multi-section, image-heavy, concrete numbers, confident even where content is still light.

1. **Hero** — full-bleed real photo relevant to the unit, headline + unit name overlaid, plus a short in-page jump-nav (About / Why Choose Us / Our Process / Get a Quote) so the page stays easy to navigate on a long scroll — Islamabad Feeds does exactly this under its hero.
2. **About [Unit]** — headline + one-line subheadline + 2 short paragraphs of real description + one supporting image → CTA to the related Products page (mirrors Islamabad Feeds' "About Islamabad Feeds" section linking through to "Poultry Feed").
3. **Facilities & Scale** — a short image gallery strip (4–5 photos) + one or two headline capacity stats specific to that unit, phrased concretely the way Islamabad Feeds does it ("150 tonnes poultry feed production capacity per hour") — not vague. Real or capacity-based figures only, per §11.
4. **Why Choose Us** — 3 feature cards, each one image + short headline + 1–2 line description (Islamabad Feeds: "Modern CPM® machinery," "Leading poultry feed supplier," "State-of-the-art feed mills"). This is a natural, non-forced place for Canadian-ownership or quality-standard framing to appear as one of the three.
5. **Our Process** — 4–5 numbered steps, each icon + photo + short title + one-line description, walking sourcing/production end to end (Islamabad Feeds: Quality Checking → Batching/Mixing → Grinding → Pelletizing → Screening & Packaging). For Maple Fresh, this is the natural home for the authenticity story in §12.
6. **Get a Quote** — phone number + quote CTA button + one more supporting image, closing the page.

**Applies to planned categories too (Grains, Produce, and Dairy until packaging lands).** Use this exact same six-section structure — do not swap in a thinner "coming soon" layout for anything not yet live. The only difference is copy tone ("launching in [timeframe]" instead of live specs/pricing) and the final CTA (general inquiry instead of a live quote form, per §3/§9.3).

**No visible "Placeholder" or "Planned" badges anywhere in the rendered page.** This is a hard rule, not a style preference. Internal build/content status belongs in PLACEHOLDERS.md only — a buyer looking at the Produce page should see a confident, complete-feeling page about what Maple Fresh Produce is and will offer, the same way Islamabad Feeds reads as a complete, established business unit. "Planned" language is fine in prose ("we're preparing to bring fruits and vegetables into the range") but must never render as a UI status chip, sticker, or badge component.

**Image relevance is mandatory, not best-effort.** Every image on every unit/product page must actually depict its subject — hens/eggs for Eggs, dairy cows/milking for Dairy, wheat/rice fields for Grains, orchards/vegetable fields for Produce. A generic unrelated stock photo (e.g., a flat-lay of wallets and sunglasses on a Produce page) is a build defect, treated the same as a broken image link — not an acceptable placeholder.

---

## 10. The "Our Farms" Question — Recommendation

Two options were raised in the original brief:

**Option A — Farms embedded per product.** Inline "Our Farms" tab on each product page. Keeps trust-building tightly coupled to the product being evaluated, but fragments the "serious operation" story.

**Option B — Farms as a fully separate page.** One strong, cohesive trust narrative, but a buyer has to leave the product story to find it.

**Recommendation — hybrid, formalized in §7 and §9.2:** "Our Farms" sits under **Businesses** as its own page with the full story. Each Products page and each homepage product block includes a single real photo + one-line sourcing credit linking through to it.

---

## 11. Data & Scale Storytelling

- **Use real, defensible figures.** GCC B2B buyers and any partner due diligence will test claims; inflated numbers are a bigger credibility risk than modest-but-true ones.
- If exact sales figures aren't available yet, **production/supply capacity** is a legitimate substitute framing (e.g. "production capacity of X million eggs annually").
- Exactly one hero statistic per business unit (§9.2) and per homepage stat slot (§8.5) — resist stacking, which dilutes the effect.

**Action needed from client:** confirm real (or capacity-based) figures per category before these are built into live site copy.

---

## 12. Authenticity, Photography & Video Strategy

- Blend **real farm/production photography** (even basic phone photography now, professionally reshot later) with **clean studio product photography** for packaging
- Avoid an all-stock look — flagged directly in the original brief
- Once AI-assisted packaging renders are ready, they become hero images for their Products pages and homepage blocks
- A short, low-cost photography pass at the actual production facility early does more for credibility than any amount of stock imagery
- **Video, not just stills.** Short looping video (5–15s, muted/autoplay-safe) adds real production value on the pages that carry the most trust weight: a hero background loop, a facilities walkthrough on Businesses → Our Farms, and a short process clip within each unit's "Our Process" step-through (§9.8). Video should follow the same authenticity rule as photography — a real (even phone-shot) farm clip beats a polished stock video of a generic facility. Until real footage exists, use contextually-matched placeholder video (Pexels Videos, Mixkit, or similar free-license sources) logged in PLACEHOLDERS.md exactly like placeholder photos.
- **Performance guardrail for video (ties to §20):** every video needs a poster image, lazy-loads outside the initial viewport, stays muted/autoplay only where the browser allows it, and falls back to a static image under `prefers-reduced-motion` or slow connections — video is the easiest way to blow the Lighthouse/performance budget if this isn't enforced from the start.

---

## 13. Design System Direction

> Pending: actual logo file — direction below is a starting point to validate against it.

- **Palette — agriculture/food-forward, not a blank corporate white.** This needs to read as a food-export house, closer to Freshload Exim/Meridian PF's use of color than a clinical SaaS site:
  - **Primary — deep agricultural green** (forest/pine tone): dominant color, not a rare accent — primary buttons, active nav states, section backgrounds, section dividers
  - **Secondary — warm harvest gold/amber**: stat numbers, secondary CTAs, highlights — ties visually to grain/wheat
  - **Grounding — earthy brown**: footer background and/or a grounding band somewhere on the homepage, gives the palette weight instead of everything floating on white
  - **Neutral base — warm ivory/cream, never stark `#FFFFFF`**: every "white" surface should be a warm off-white, not clinical white — this is a common miss, don't let plain white become the default background by omission
  - **Accent — restrained Canadian red**: credential-only — trust badge, key CTA — stays the smallest color role, not the dominant one
- **Section-rhythm rule:** no two consecutive sections on any page may both be plain cream/white. Alternate: cream section → deep-green section (light text) → image-backed section → cream section, the way Freshload/Meridian break up their pages with colored bands and image sections rather than one long white scroll. This is what actually fixes the "totally white" look — it's a color-distribution rule, not just a palette list.
- **Typography:** confident serif or refined sans for the "Foods" wordmark, clean sans for body copy
- **Motif:** subtle maple leaf as a credential/badge element, not decorative wallpaper
- **Photography treatment:** consistent, warm, natural color grading across product and farm photography — this also does a lot of work against the "white site" problem, since the imagery itself carries most of the green/earth/gold color the palette above only accents
- **Packaging integration:** angled hero product shots once packaging renders are ready, not flat mockups

---

## 14. 3D & Motion Component Library

All picks are from **21st.dev**, sourced from the **Aceternity UI** collection — Tailwind + Framer Motion, copy-paste `shadcn`-style installs (no extra runtime dependency beyond what §15 already recommends), no Three.js/WebGL overhead, so they don't work against the performance targets in §20.

### 14.1 Hero — Container Scroll Animation
- **What it does:** tilts a container in 3D perspective (`rotateX`) and flattens it as the user scrolls into view — described by its author as "perfect for hero or marketing sections"
- **Most-used 3D component in the library** (6.5k uses) — proven, not experimental
- **Applied to:** homepage hero (§8.3) — mount the hero product/packaging image inside it
- **Install:** `pnpm dlx shadcn@latest add "https://21st.dev/r/aceternity/container-scroll-animation"`

### 14.2 Hero alternative — Hero Parallax
- **What it does:** multiple independent image layers drift at different depths/speeds on scroll
- **When to use instead of 14.1:** if the client wants literal separate floating layers (egg / milk / produce each moving independently) rather than one tilting container — closer to Freshload Exim's actual layered-object hero style
- **Recommendation:** pick one of 14.1 or 14.2 for the hero, not both — keeps to the "one hero motion moment per view" principle (§17.1)

### 14.3 Product cards — 3D Card Effect
- **What it does:** mouse-tilt/perspective hover on a card, more premium than a flat scale-hover
- **Applied to:** homepage "Our Products" blocks (§8.7) and individual Products pages (§9.3) packshot grids

### 14.4 Testimonials — Animated Testimonials
- **What it does:** built-in 3D image rotation between quotes rather than a flat crossfade
- **Applied to:** homepage testimonials (§8.11), once real client quotes exist

### 14.5 Our Farms storytelling — Sticky Scroll Reveal
- **What it does:** pins an image/container while accompanying text scrolls alongside it, revealing new content as the user scrolls
- **Applied to:** Businesses → Our Farms (§9.2) — pin a facility photo while the sourcing/process story scrolls beside it

---

## 15. Technical Stack Recommendation

| Layer | Recommendation |
|---|---|
| Framework | Next.js (SSR/SSG) — SEO matters for GCC B2B search discovery |
| Animation | Framer Motion (required by the §14 components) + GSAP ScrollTrigger for scroll sequences not covered by them |
| UI components | 21st.dev / Aceternity components (§14), shadcn/ui conventions |
| Icons | lucide-react for general UI icons; `react-icons` (or `simple-icons`) for social brand logos (Instagram, Facebook, LinkedIn, TikTok, WhatsApp) — lucide doesn't cover these reliably, don't approximate brand logos with generic shapes |
| CMS | Headless CMS so product/stat/testimonial content is editable as real figures/packaging assets arrive |
| Forms | Inquiry/quote form → SMTP + CRM webhook, routed by category |
| Hosting | Vercel or equivalent CDN — fast delivery to GCC region |

---

## 16. Admin / Content Management Panel

### 16.1 Purpose
Serves §11 (accurate stats) and §12 (real photography and video) directly — the client adds/swaps photos, video clips, and figures as they become available, without a developer for every update.

### 16.2 What the client can manage

| Module | What it controls | Where it appears on-site |
|---|---|---|
| Product Photos | Upload/reorder/replace packshot images per product; mark one as each page's hero image | Products pages (§9.3), homepage "Our Products" (§8.7) |
| Farms & Facility Gallery | Bulk-upload real on-site photos, add captions, group by facility — the "real base project" photo pipeline | Businesses → Our Farms (§9.2), homepage §8.8, News → Media Gallery (§9.5) |
| Video Clips | Upload short facility/process video clips with auto-generated poster frames (§12) | Homepage hero background (§8.3), Businesses → Our Farms (§9.2), Our Process step-throughs (§9.8) |
| Homepage Hero Imagery | Swap the hero product image(s) inside the §14.1/§14.2 component | Homepage hero (§8.3) |
| Stats & Figures | Edit the 4 stat values/labels | Homepage stats row (§8.5, §11) |
| Certifications & Standards | Upload certification badges/logos as issued | About → Quality Standards (§9.1), homepage §8.10, footer |
| Testimonials | Add/edit client quotes once real ones exist | Homepage §8.11 |
| News & Press | Publish articles/press releases | News section (§9.5) |
| Business & Product Descriptions | Edit copy per Business unit / Product page | §9.2, §9.3 |

### 16.3 Technical approach
The headless CMS's native admin (Sanity Studio or Strapi) provides this out of the box — drag-and-drop media library, automatic image optimization, alt-text fields for SEO/accessibility (§19). A fully custom admin UI is only worth building if the native panel can't be simplified enough for a non-technical user.

### 16.4 Access & mobile use
- Single client login to start; role-based access (Admin/Editor) if more than one person on the client's team manages content
- Upload flow should work from a phone browser, since a lot of real photography (§12) will be taken on-site
- A short upload guide (image size/orientation tips) keeps client-submitted photos at a usable resolution

---

## 17. Animation & Motion Specification

### 17.1 Global Principles
Animate `transform`/`opacity` only, respect `prefers-reduced-motion` (§18), stagger grouped elements, keep exactly one hero motion moment per view — the §14.1/14.2 choice is that moment on the homepage.

### 17.2 Section-by-Section

| Element | Trigger | Animation | Duration | Notes |
|---|---|---|---|---|
| Utility bar | Scroll down | Slides up + fades out; reverses on scroll up | 250ms | |
| Sticky nav | Scroll | Background solidifies, height condenses | 300ms | |
| Mega-menu (Businesses/Products dropdowns) | Hover/focus | Fade + slide-down, staggered child links | 200ms | |
| Mobile menu | Tap hamburger | Hamburger morphs to X; panel slides in + backdrop fades | 250–300ms | |
| Hero product imagery | Page load / scroll into hero | **Container Scroll Animation** (§14.1) — tilts flat as the section scrolls into view | Tied to scroll position | Or **Hero Parallax** (§14.2) if layered floating look is preferred — pick one |
| Hero headline/CTA | Page load | Fade-up, staggered after imagery settles | 500ms | |
| Canadian trust badge (hero) | Page load | Fades+scales in last, single subtle pulse | 400ms + 300ms pulse | The "payoff" element — last beat, not first |
| "Who We Are" section | Enters viewport | Text fades-up; image fades+scales from 96% | 500ms | |
| Stat counters (§8.5) | Enters viewport | Count up 0→final value, `ease-out` deceleration | 1000ms | One-time trigger |
| "Our Businesses" tiles (§8.6) | Section enters viewport | Stagger fade-up, 60ms between tiles | 400ms each | Hover: icon lifts slightly, tile background tints |
| "Our Products" category blocks (§8.7) | Section enters viewport | Each category block fades-up in sequence | 500ms each, 150ms stagger | |
| Product packshot cards | Category block enters / hover | Stagger fade+scale-in on entry; **3D Card Effect** (§14.3) on hover | 350ms entry | |
| Our Farms photo section | Enters viewport | **Sticky Scroll Reveal** (§14.5) — image pins, story scrolls alongside | Tied to scroll position | |
| Certification badges | Enters viewport | Stagger fade-in, single subtle pulse once fully in | 300ms each + 300ms pulse | |
| Testimonials | Enters / rotates | **Animated Testimonials** (§14.4) — 3D image rotation between quotes | 400ms per rotation | Pause-on-hover |
| CTA banner | Enters viewport | Fade-up, button gets a single subtle pulse | 400ms + 300ms pulse | |
| News cards | Enters viewport | Stagger fade-up; hover: image scale + card lift | 400ms each | |
| Footer | Enters viewport | Fade-up | 400ms | |
| Buttons (global) | Hover | Fill/border transition, icon-arrow nudges 4px right | 150–200ms | |
| Forms (quote/contact/apply) | Focus/error/submit | Floating labels, animated focus border, shake-on-error, loading→success button | 150–400ms per state | |
| Route change (internal nav) | Link click | Current page fades+slides out slightly; new page fades+slides in | 250ms out / 300ms in | Header/footer persist, no re-animate |

---

## 18. Responsive Behavior

- **Mobile:** hero 3D component (§14.1/14.2) simplifies to a flat fade/scale entrance — scroll-tilt and layered parallax are desktop-only, too costly and disorienting on smaller viewports; category blocks stack vertically; hover effects (3D Card Effect, button fills) become tap-scale feedback only
- **Desktop:** full effect set as specified in §17

---

## 19. Accessibility Requirements

- Full `prefers-reduced-motion` support — all entrance/scroll/3D animation collapses to instant/opacity-only; looping/pulsing elements pause
- All interactive components (mega-menu, mobile menu, testimonials carousel, forms) fully keyboard-operable with visible focus states
- Color contrast (WCAG AA minimum) maintained across button/hover/focus states, including the Canadian-red accent
- Stat counters use appropriate ARIA handling so they don't create screen-reader noise

---

## 20. Performance Requirements

- Target LCP < 2.5s, CLS < 0.1, INP < 200ms
- All animation uses `transform`/`opacity` only — the §14 components are CSS/Framer Motion based specifically to avoid WebGL/Three.js weight
- Images served as responsive WebP/AVIF with reserved aspect-ratio boxes to prevent layout shift
- CMS-uploaded photos (§16) are auto-optimized on upload so client image uploads don't degrade LCP over time

---

## 21. SEO Considerations

- Blog/News section targeted at Dubai/GCC food-import search terms
- Organization structured data, expanded to include Canadian registration once formalized
- Individual URLs per Business unit (§9.2) and per Product category (§9.3), not anchor-only sections, for indexing depth
- `hreflang`/regional targeting for UAE search as the primary market

---

## 22. Open Items / Needed From Client

1. Logo file — needed to lock the palette/typography in §13
2. Real or capacity-based figures for the stats row (§11)
3. Packaging renders (egg carton, dairy cartons) as completed
4. Canadian registration status/documents — determines when the certification badge (§8.10) goes live
5. Farm photography — even a first pass unblocks §12
6. Any existing testimonials/client references, to decide whether §8.11/§14.4 launches at v1 or is added later
7. Content for a Company Profile PDF — worth producing even as a v1.5 item
8. Confirm how many people on the client's team need admin/upload access (§16.4)
9. Confirm hero treatment preference — Container Scroll Animation (§14.1) vs. Hero Parallax (§14.2)
10. Actual social media handles/URLs (Instagram, Facebook, LinkedIn, TikTok, WhatsApp business number) for the footer and Contact page (§8.14, §9.7) — until these exist, link placeholders should point to the platform's homepage, not a fabricated handle

---

## 23. Proposed Phased Timeline

| Phase | Scope | Duration |
|---|---|---|
| 1 | Logo/brand intake, figure confirmation, IA sign-off, hero component decision (§14) | 3–5 days |
| 2 | Homepage wireframe + design system, benchmarked against §2 | 1 week |
| 3 | High-fidelity design — all pages in §9 | 1–2 weeks |
| 4 | Development — CMS setup + admin panel (§16), §14 component integration, all pages (§9) | 3–4 weeks |
| 5 | QA, performance, mobile testing, client admin-panel walkthrough | 1 week |
| 6 | Launch — Eggs live, Dairy activates when packaging is ready, certifications/testimonials added as they become real | — |
