# Placeholders — what's real vs. stand-in

Maintained throughout the build per PRD §22. Every item below must be swapped
for real content before launch.

> **Policy change (this pass):** per the corrected §8.10 and "Problem A", NO
> visible "pending / planned / placeholder / sample / coming soon" label renders
> anywhere on the live site. Placeholder status is tracked HERE only. Internal
> `isPlaceholder` / `status` data flags are retained in `src/content/*` to drive
> CTA routing and future swaps, but never render as a badge.

## Logo & brand — BLOCKED

- [ ] **Logo file** — the referenced `OneDrive\Documents\maple fresh logo.pdf`
  is not present on disk (OneDrive cloud-only, not downloaded), so it could not
  be read or integrated. The site uses a typographic wordmark ("Maple Fresh" +
  green "Foods") with an inline-SVG maple-leaf badge. **To integrate:** drop the
  logo into `public/` (or right-click → "Always keep on this device" in
  OneDrive, then tell me) and it goes into `src/components/layout/logo.tsx`;
  re-validate the §13 palette against the real brand colors.

## Imagery — contextual placeholders (loremflickr)

- [ ] All photography is contextual keyword-matched placeholder imagery via
  `loremflickr.com` (locked seeds for determinism), generated through the
  `flickr()` helper in `src/content/images.ts`. Each slot's keywords match its
  literal subject (eggs, henhouse, dairy cow, wheat field, rice paddy, shipping
  container, Dubai skyline, etc.). **To swap:** replace the `flickr(...)` call at
  each usage with the real asset URL/path — the `ImageAsset` shape is unchanged,
  so no component edits are needed. Affected: `src/content/{products,businesses,
  news}.ts`, homepage sections, About/Careers/Contact/Export page heroes.

## Video (§12)

- [ ] `public/video/facility-placeholder.mp4` is a **self-hosted placeholder
  clip** (the moving footage is generic). It is wired into: Our Farms (the
  primary "facilities walkthrough"), all 4 Business unit pages (Facilities &
  Scale section), each with a CONTEXTUAL poster image. Replace this single file
  (or per-unit `video.src` in `src/content/businesses.ts`) with real facility
  footage. Component: `src/components/motion/facility-video.tsx` (muted/autoplay/
  loop, lazy `preload=none`, reduced-motion → static contextual poster).

## Stats & figures (§11)

- [ ] Homepage stat row (`src/content/stats.ts`) and per-business-unit stats
  (`src/content/businesses.ts`) are **capacity-framed illustrative figures**
  (§11 permits capacity as a substitute for sales figures). Presented
  confidently with no "placeholder" marker. **Confirm the real/capacity numbers
  with the client before launch** — years in operation, egg supply capacity,
  dairy capacity, on-time rate, and each unit's headline stat.

## Certifications (§8.10, corrected)

- [ ] `src/content/certifications.ts` is an **empty array by design**. The
  homepage §8.10 section, About → Quality Standards badge row, and footer badges
  all render nothing until real certificates exist. Populate the array (name,
  issuer, real badge image) and all three locations light up automatically.

## Social accounts & WhatsApp (§8.14 / §9.7 / §22)

- [ ] No real social accounts exist yet. `src/content/site.ts → social` links
  each platform to its **homepage** (instagram.com, facebook.com, linkedin.com,
  tiktok.com), not a fabricated handle. Swap for real account URLs.
- [ ] `whatsappNumber` (`site.ts`) is a **placeholder** (`971555550198`) used by
  the sitewide floating WhatsApp button and the Contact page. Replace with the
  client's real WhatsApp business number (E.164 digits, no `+`).
- [ ] Phone numbers in `site.ts` (`+1 416 555-0142`, `+971 4 555 0198`) are
  placeholder `555` numbers — replace with real lines.

## Testimonials (§8.11 / §14.4)

- [ ] `src/content/testimonials.ts` is empty by design — the Animated
  Testimonials section (§14.4) does not render until real client quotes exist.

## Management team (§9.1)

- [ ] `src/content/management.ts` presents leadership **by role** (no invented
  names/faces/bios, no "pending" labels). Cards show a branded monogram tile +
  role remit. Swap in real names, photos, and bios when provided.

## News & Press (§9.5)

- [ ] The 3 articles in `src/content/news.ts` are illustrative sample content
  (no visible "sample" label). Media Gallery is 8 contextual placeholder images.
  Replace with real posts/photos via the CMS (§16).

## Canadian registration status (§22 item 4)

- [ ] The homepage hero "Canadian-owned" badge and "Why Canadian-Owned Matters"
  page present the positioning confidently. Once registration is formally
  confirmed, treat it as a visible credential and add the registration detail /
  any issued certificate (which also activates §8.10).

## Careers (§9.6)

- [ ] `src/content/careers.ts` — 3 sample job openings (no visible "sample"
  label). Confirm real openings before launch.

## Company Profile PDF (§8.14 / §9.1 / §22 item 7)

- [ ] No Company Profile PDF exists. The previously-shown "PDF (pending)"
  controls were **removed** (Problem A). Add a real download link in the footer /
  Quality Standards page once the asset is produced.

## Forms have no real backend (§15)

- [ ] Contact (`contact-form.tsx`) and Apply (`apply-form.tsx`) validate and
  show loading/success states, but submission is simulated client-side only.
  §15 calls for SMTP + CRM webhook — needs the client to provision a provider.

## CMS / hosting provisioning (§15 / §16)

- [ ] `src/content/*.ts` mirrors a headless-CMS schema so it can be swapped for
  real Sanity/Strapi queries, but no CMS project is provisioned (client account
  step). No live hosting/deployment exists — local-only until the client deploys.

## Animation engine note (important)

- [ ] **Time-based Framer Motion tweens do not run in this Next 16 / React 19 /
  Turbopack stack** — infinite loops and `whileInView`/entrance tweens settle to
  their end state instantly (confirmed in-browser: an infinite blob loop held
  `transform:none`). To guarantee visible motion, continuous/entrance/scroll-
  reveal animation is driven by **CSS keyframes + IntersectionObserver** instead
  (background blobs, hero float/rise, section reveals & staggers — all verified
  animating). Framer is kept only for **interactive** motion values (3D hover
  tilt, scroll-linked container tilt) which are event-driven and DO work. If a
  future Next/Framer upgrade fixes the frameloop, the CSS layer can stay as-is
  (it's more performant for continuous decorative motion anyway).

## MCP tools requested but unavailable this session

- [ ] `magic-mcp` (21st.dev) and `shadcn-ui-mcp-server` are NOT connected in this
  session (verified via the connector registry — not installable from here). The
  four §14 components (Container Scroll Animation, 3D Card Effect / TiltCard,
  Animated Testimonials, Sticky Scroll Reveal) and all shadcn-style primitives
  were **hand-built** to the same Aceternity spec. `framer-motion` and
  `react-icons` are installed. No functional gap — noting the substitution.

## SEO — hreflang (§21)

- [ ] True `hreflang` alternates need real region-specific URLs, which don't
  exist (one site version). Regional intent is signaled via
  `openGraph.locale: "en_AE"`. Per-country pages are a later content/IA decision.
