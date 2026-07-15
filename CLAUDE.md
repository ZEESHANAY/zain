@AGENTS.md

# Maple Fresh Foods — project guide

Marketing website for **Maple Fresh Foods**, a Canadian-owned food-export house supplying Grade A table eggs (today) plus dairy, grains, and produce to Dubai and the wider GCC. This is a **brand/marketing site** (design is the product), not an app UI. Full strategy is in [PRODUCT.md](PRODUCT.md); every unfinished/placeholder item is tracked in [PLACEHOLDERS.md](PLACEHOLDERS.md).

## Stack

- **Next.js 16** (App Router) + **React 19**, **TypeScript**, **Turbopack**.
- **Tailwind CSS v4** (config-less; tokens live in `src/app/globals.css` under `@theme`). Use `@tailwindcss/postcss`, never the v3 `tailwindcss` PostCSS plugin.
- **motion** (Framer Motion successor, `motion/react`) for interactive/scroll-linked motion; **GSAP + Lenis** for smooth scroll; **@react-three/fiber + three** for the (optional) 3D pieces; **Radix UI** primitives; **react-hook-form + zod** for forms; **lucide-react** icons.

## Commands

- `npm run dev` — dev server (this environment runs it on port 3100 via `.claude/launch.json`).
- `npm run build` / `npm run start` — production build / serve.
- `npm run lint` — ESLint. `npx tsc --noEmit -p tsconfig.json` — type-check (run after edits).

## Structure

- `src/app/**` — routes (App Router). Home is `src/app/page.tsx`; interior sections under `about/`, `businesses/`, `products/`, `careers/`, `news/`, `contact/`, `export/`, `gallery/`.
- `src/components/sections/**` — page sections. `src/components/motion/**` — reusable motion (reveal, parallax-image, hero-carousel, tilt-card, stat-counter, hero-3d-background). `src/components/ui/**` — primitives (button, card, dialog, …). `src/components/layout/**` — header, footer, logo. `src/components/templates/**` — product & business-unit page templates.
- `src/content/**` — typed, CMS-shaped content (`products.ts`, `businesses.ts`, `stats.ts`, `values.ts`, `nav.ts`, `site.ts`, `images.ts`). Swap these for a headless CMS later without touching components.
- `src/lib/` — `utils.ts` (`cn`), `animation-variants.ts`.

## Design system

- **Palette (tokens in `globals.css`):** brand red `--color-maple-red` (#a01313), deep green `--color-fresh-green` (#14281D) family, gold accent `--color-gold` (#ee7406). Neutrals: `--color-paper`/`--color-cream`/`--color-ink`. Always use tokens (e.g. `text-maple-red`, `bg-fresh-green-deep`, `text-gold`) — never hardcode hex in components.
- **Type:** `--font-display` = Outfit (headings), `--font-body` = Inter (body). Committed identity — don't swap the families.
- **Register/art direction:** brand voice is *trustworthy, Canadian, premium*. Sections are art-directed across three lanes — warm/cinematic (hero slider, Our Farms provenance band), clean/modern-premium (white credibility sections), bold-heritage color moments (stats, CTA) — but the voice stays consistent.
- **A11y target:** WCAG 2.1 AA — 4.5:1 text contrast, keyboard-visible focus (global `:focus-visible` baseline in `globals.css`), and every animation respects `prefers-reduced-motion`.

## Motion approach (important)

Time-based **Framer/motion tweens do not run reliably** on this Next 16 / React 19 / Turbopack stack (see PLACEHOLDERS.md). So:

- Continuous / entrance / scroll-reveal motion is **CSS-keyframe + IntersectionObserver** driven (`reveal.tsx`, `globals.css` keyframes) — reliable.
- **Event-driven** motion values DO work: pointer tilt (`tilt-card`, `hero-3d-image`) and scroll-linked `useScroll`/`useTransform` (`parallax-image`).
- Shared easing curve: `cubic-bezier(0.16, 1, 0.3, 1)`. Prefer specific `transition-[...]` properties (never `transition-all`); give pressable elements an `active:` state.

## Working conventions

- Match the surrounding code's style; keep components small and cohesive.
- After any UI edit an **impeccable** design hook auto-runs; a clean result is not proof of good design — keep following the design system.
- Never render "coming soon / placeholder / pending" labels on the live site (the standing "Problem A" policy); track placeholder status in PLACEHOLDERS.md only.
- Photography under `public/images/` is real; keyword-matched `loremflickr` via `flickr()` in `src/content/images.ts` is the stand-in system for slots without real assets.
