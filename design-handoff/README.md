# nicotinepouches.co.nz — Claude Code handoff bundle

You are taking over from the design phase. The visual system is locked. This README tells you what's in the bundle, what to build, and the constraints you must not break.

---

## 1. Project at a glance

**What it is.** A New Zealand information & discovery site for nicotine pouches. **It does not sell.** It lists products with editorial detail and redirects adults to overseas retailers via a pre-redirect interstitial. Personal import is legal under NZ law for tobacco-derived nicotine pouches; domestic sale is not.

**What it must feel like.** _NYT Cooking_ of nicotine pouches. Editorial, calm, authoritative. The typography is the brand.

**Audience.** New Zealand adults (18+) who already know the category. Speak to them as such.

---

## 2. Build stack — locked

|           |                                                                                |
| --------- | ------------------------------------------------------------------------------ |
| Framework | **Next.js 15** (App Router)                                                    |
| Language  | **TypeScript**                                                                 |
| Styles    | **Tailwind CSS v4** (CSS-first config via `@theme`)                            |
| CMS       | **Sanity**                                                                     |
| Deploy    | **Vercel**                                                                     |
| Fonts     | `next/font/google` — Fraunces, Geist, Geist Mono (self-hosted, `display:swap`) |

Do not introduce: shadcn/ui, daisyUI, MUI, styled-components, CSS-in-JS, animation libraries. Tailwind + native CSS only.

---

## 3. What's in this bundle

```
handoff/
├── README.md                    ← you are here
├── tokens.css                   ← CSS variables, drop into globals.css
├── theme.css                    ← Tailwind v4 @theme block (import after tokens)
├── component-specs.md           ← 13 component specs with states + dimensions
├── voice-and-rules.md           ← content voice, hard rules, do/don't
└── (also reference)
    ├── /pages/                  ← 10 reference HTML mockups, fully responsive
    ├── /design-system/          ← Tokens.html, Wordmark.html, Components-*.html
    └── /uploads/PLAN-nicotinepouches-DESIGN.md   ← full underlying plan
```

---

## 4. Build order

Work in this sequence. Do not skip ahead.

1. **Scaffold** Next 15 App Router + Tailwind v4 + TypeScript + Sanity. Self-host fonts via `next/font/google`. Add `tokens.css` → `globals.css`; import `theme.css` for Tailwind tokens. Confirm a blank page renders with the cream background and Geist body.

2. **Chrome.** Build `app/layout.tsx` with: the R18 head strip, the sticky header (wordmark + nav + search), the footer (4-column desktop → 1-column mobile). All chrome is shared across every route.

3. **13 components.** Build in the order listed in `component-specs.md`. Each lives in `components/ui/` (primitives) or `components/site/` (composed). Use the reference HTML in `/design-system/Components-*.html` as your fidelity target.

4. **Pages.** Build the 10 routes in the order in `pages/`. Use the reference HTML as the layout target. Wire the CMS reads to Sanity (schemas: `product`, `brand`, `article`, `retailer`, `flavour`, `strength-level`, `legal-update`).

5. **Age gate & pre-redirect interstitial.** Both are client islands. Age gate: full-screen modal, focus-trapped, persists confirmation in localStorage with 30-day expiry. Interstitial: server-rendered route at `/out/[retailer]/[product]` with a 3-second client countdown.

6. **Responsive.** The reference HTML uses three breakpoints already: 1024px (tablet), 768px (mobile), 480px (small mobile). Match them exactly — the design has been validated at these sizes.

7. **A11y & SEO.** WCAG 2.1 AA. Skip-to-content link. Focus rings 2px accent at 2px offset, never removed. Schema.org markup on every page (Product, Article, FAQPage, HowTo, Organization).

---

## 5. Hard rules — do not violate

These are non-negotiable. The whole positioning collapses without them.

- **No emojis.** Anywhere. Ever.
- **No exclamation marks** in copy.
- **No image of a person putting a pouch in their mouth** (NZ Smokefree Act / ASA sensitivity).
- **No lifestyle "happy customer" props** — no hands holding cans, no scattered pouches.
- **No gradients on UI surfaces.** (A subtle paper-grain texture on the cream is fine.)
- **No glassmorphism, glow, neon, or "modern startup template" tropes.**
- **No drop shadows.** Use 1px borders in stone tones or whitespace for separation.
- **No body text below 17px.** Mobile heroes never below 40px.
- **All primary CTAs use `--color-accent` (`#2C3E2E`).**
- **All cards separated by 1px borders or whitespace, never shadows.**
- **All interactive elements ≥ 44×44px** touch target.
- **The site does not sell.** Every "Buy" action routes through `/out/[retailer]/[product]`; the actual sale happens on the retailer's site.

---

## 6. Tokens — Tailwind v4 setup

`tokens.css` is a pure CSS-variable file. Drop it into `app/globals.css` (or import it from there). `theme.css` translates those variables into Tailwind v4 tokens via `@theme inline`, so you can write `bg-cream`, `text-ink`, `border-stone-100`, `font-display`, etc. without any JS config file.

```css
/* app/globals.css */
@import 'tailwindcss';
@import '../handoff/tokens.css';
@import '../handoff/theme.css';

/* page-specific layers go below */
```

Tailwind v4 does not need `tailwind.config.ts`. If you create one, it is wrong. Use `@theme` only.

---

## 7. Content authoring — Sanity schemas

Minimum schemas (build to taste, but cover these):

- **`product`** — name, slug, brand (ref), strength (number mg), strength-level (ref), flavour (ref), format (slim/mini/maxi), pouchesPerCan, totalNicotine (computed), images[], description (portable text), tastingNotes, retailerPrices[] (retailer ref + url + price NZD), notes.
- **`brand`** — name, slug, logo, country, foundedYear, positioning (mainstream/strong/premium/niche), oneLine, story (portable text), heroImage, timeline[].
- **`article`** — title, slug, category, hero, deck, author (ref), publishedAt, updatedAt, readingMinutes, body (portable text with custom blocks: pull-quote, inline-product, comparison-table, faq, figure), relatedArticles[], relatedProducts[].
- **`retailer`** — name, slug, country, shipsTo[] (incl NZ), avgDeliveryDays {min,max}, paymentMethods[], legallyShipsToNZ (boolean), notes.
- **`legalUpdate`** — date, headline, body, status (passed/current/tracking/draft), confidence.
- **`flavour`**, **`strengthLevel`**, **`author`** — small reference schemas.

Each `article` body has custom portable-text blocks. Render them via `@portabletext/react` with the custom block components in `components/portable-text/`.

---

## 8. Specific implementation notes

- **Wordmark.** Always lowercase, Fraunces, with optional terminal period in `--color-accent`. Never italic. Two colours only: ink on cream, or cream on ink.
- **Fraunces axes.** `opsz` 144 at display sizes; `SOFT` ~30 default; italic uses `SOFT` ~50. `WONK` off.
- **Eyebrows.** 12px, uppercase, `letter-spacing: 0.08em`, Geist 500, in `--color-stone-500`.
- **Numerals.** Strength callouts use Fraunces with `font-feature-settings: "lnum", "tnum"`.
- **Hover on product card.** Image scales 1.02 over 300ms, 1px ink border fades in. No drop shadow on hover.
- **Motion.** Easing `cubic-bezier(0.32, 0.72, 0, 1)` for everything. 200ms micro / 400ms layout / 600ms page enter.
- **Mobile nav.** Hamburger → full-screen sheet, Fraunces 32px links, numbered. Focus-trapped. Esc to close. (Reference implementation in `/pages/mobile-nav.js`.)
- **Mobile sticky CTA.** Product detail only. 56px tall, accent fill, retailer + product + price + arrow. Reserves bottom padding on `body`.
- **Pre-redirect interstitial.** Always 3-second countdown. Always shows: retailer name, NZD indicative price, "tobacco-derived" confirmation, "personal import under 50g" reminder. Manual continue + go-back both always available.

---

## 9. Voice — read `voice-and-rules.md`

Two-sentence summary: direct, plain, knowledgeable. Speak to an adult who already knows the category. No welcomes, no exclamations, no "amazing", no filler.

---

## 10. When you're done

The site should feel like a calm, opinionated editorial publication that happens to have a product database. If a page feels busy, strip it. If a copy block feels enthusiastic, rewrite it. The typography and whitespace do the heavy lifting; nothing else needs to compensate.

Ship to Vercel. Lighthouse should hit 100/95/100/100 (perf/a11y/best/SEO) on the home and product-detail pages. The site is content-heavy and image-light — there's no excuse not to.
