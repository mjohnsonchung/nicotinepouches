# Claude Design Intake Brief — nicotinepouches.co.nz

**How to use this file**: Open claude.ai/design. Start a new project. Upload `PLAN-nicotinepouches-DESIGN.md` as a project attachment. Then paste everything below (from "Project" onward) as your opening message.

---

## Project

We're designing **nicotinepouches.co.nz** — a New Zealand information and discovery site for nicotine pouches. The site does not sell. It lists products with editorial-grade detail and redirects to overseas retailers, where adult NZ users can personally import (legal under NZ law for tobacco-derived nicotine pouches). The goal is **SEO authority and trust**, not flashy commerce.

**Audience**: New Zealand adults (18+) who already know what nicotine pouches are and currently struggle to find them domestically. Speak to people who already know the category.

**Aesthetic direction**: Clean Scandi / premium / editorial. Think _NYT Cooking_, _Aesop_, _Le Labo_, _MR PORTER_ — never vape shop, never modern-startup-template, never Apple knockoff.

The attached design plan defines the full system. Sections 4 (colour), 5 (typography), 6 (layout), 9 (components), and 10 (page-by-page) are operationally important.

---

## Design system (locked — apply everywhere)

**Colours**

- Background `#F6F2EA` (warm cream)
- Surface `#FBF8F1` (paper)
- Stone divider `#E8E2D5`
- Stone border `#C2B9A6`
- Secondary text `#8B8273`
- Primary text `#1A1816` (near-black ink)
- Accent `#2C3E2E` (deep forest — primary CTAs and key links only)
- Accent soft `#E6EBE2`
- Alert `#8B2E2E`

Discipline: roughly 80% neutrals, 15% ink, 5% accent. No gradients on UI. No drop shadows.

**Typography**

- Display: **Fraunces** (Google Fonts), variable. SOFT axis ~30, WONK off. opsz 144 at display sizes.
- Body: **Geist** (Google Fonts), 400 default / 500 emphasis / 600 sparingly
- Mono: **Geist Mono** (numerical specs and code-style callouts only)

Body text 17px with 1.6 line-height (non-negotiable). Hero headlines 60-72px display. Eyebrows 12px uppercase tracked 0.08em.

**Spacing**: 8px base. Major section padding 96-128px on desktop. Max content 1280px. Max prose column 660px.

**Layout**: 12-col desktop / 8-col tablet / 4-col mobile. Asymmetric compositions over centred. Generous whitespace — when in doubt, add more.

**Motion**: easing `cubic-bezier(0.32, 0.72, 0, 1)`. Durations 200ms (micro), 400ms (layout), 600ms (page enter). Subtle only. No carousels, no parallax, no decorative animation.

---

## What to design — in this order

### 1. Wordmark (first, before anything else)

Three variations of a typographic wordmark in Fraunces, tight tracking, all lowercase, set in ink on cream:

- `nicotinepouches` (clean)
- `nicotinepouches.` (with terminal period)
- `nicotinepouches` with smaller `.co.nz` tucked at the end
- Also a single-letter `n` favicon mark on cream background

### 2. Core component library (13 components, in this order)

1. **Primary button** — accent forest fill, cream text, 0 radius, uppercase 12px tracked 0.08em, 600 weight, 14px Y / 24px X padding
2. **Secondary button** — 1px ink border, ink text, cream fill
3. **Ghost button** — ink text only, underline on hover
4. **Redirect CTA** — primary style + small external-link icon right. This is the most-clicked element on the site; make it feel intentional.
5. **Product card** — 1:1 image on paper background, brand eyebrow (12px uppercase accent), product name in Fraunces 22px, strength + flavour subline in body 15px stone-500, mono price small. Hover: 1px ink border fades in, image scales 1.02 over 300ms.
6. **Brand card** — logo on cream, brand name display 28px, one-line description, "View {Brand} pouches →" link
7. **Specs panel** — key-value table. Each row: eyebrow label + body value, numerals in Fraunces for strength callouts. Example rows: `STRENGTH 6 mg / pouch`, `POUCHES PER CAN 20`, `TOTAL NICOTINE 120 mg`, `FORMAT Slim`, `FLAVOUR Cool Mint`, `MANUFACTURER Swedish Match`, `NICOTINE SOURCE Tobacco-derived`
8. **Filter chip** — 1px stone-300 border + ink text default; accent fill + cream text selected
9. **Disclaimer panel** — accent-soft background, 1px accent border, eyebrow label "LEGAL NOTE", short text: "Not sold in New Zealand. Tobacco-derived nicotine — legal to personally import for adult use under NZ law. Keep your order under NZD $1,000."
10. **Age gate modal** — full-screen cream, wordmark top-centre, display headline "Are you 18 or over?", 2-3 sentence explanation, two stacked CTAs ("Yes, I'm 18+" primary / "I'm under 18" ghost), footer micro-copy referencing Terms
11. **Pre-redirect interstitial** — full-screen cream, top line "You're leaving nicotinepouches.co.nz", summary block (retailer name, NZD $1,000 import limit, tobacco-derived confirmation), 3-second auto-redirect countdown, primary "Continue to {Retailer} →" button, ghost "Go back" button
12. **Header** — slim 64px sticky, wordmark left, primary nav (Brands / Strengths / Flavours / Guides / Legal) centre or right
13. **Footer** — 4 columns desktop, cream background, 1px stone-100 top border, columns: Brands / Strengths / Guides / About. Bottom strip: wordmark, copyright line, accessibility statement link.

Also: **mobile sticky bottom CTA** (56px tall, full-width, primary style) — used on product detail.

### 3. Pages (in this order — 10 total)

1. **Home** — asymmetric hero (display 60-72px left-aligned ~60% width, single hero image right with 3 pouch cans on paper surface), 4-icon trust strip ("Tobacco-derived only" / "Legal personal import" / "Curated brands" / "NZ law tracker"), 12-logo brand wall (4×3 desktop), 4 large strength cards with mg range in Fraunces ~96px, 8 featured products (4-up grid), 3 article cards, legal status callout band (accent-soft full-bleed, links to regulation tracker), footer

2. **Product detail** — breadcrumb, 2-col split (image gallery left with 3-4 images and thumbnails, info right), brand eyebrow + product name in Fraunces 40px, specs panel, primary redirect CTA, alternative retailers list (2-3 with prices), disclaimer panel, "More from {Brand}" 4-up grid, "Guides about {Brand}" 2-3 cards, "Compare to" callout. Mobile: sticky bottom CTA active.

3. **Brand index** (`/brands/`) — short hero headline, grid of brand cards 3-up desktop, grouped by positioning: "Mainstream" / "Strong & Extra Strong" / "Premium / Niche"

4. **Brand detail** — large brand logo + country/year + one-sentence positioning, brand story 2-3 paragraphs with single feature image, filterable product grid, "Articles about {Brand}" below

5. **Strength category** (use "Strong 13-22mg" as the example) — huge typographic display of mg range (Fraunces 120px), subhead "Stronger nicotine pouches for established users.", editorial intro 2-3 paragraphs, product grid with brand/flavour filters

6. **Article / Guide** — full-bleed 16:9 hero image, category eyebrow, large display title, author + date + reading time, 660px reading column with generous leading, drop cap option on featured, pull quotes (large display face with 2px accent rule on left), inline product callouts (mini cards embedded in flow), FAQ accordion blocks, author bio block end-of-article, 3-up related articles, 3-up related products

7. **Legal Status NZ** — anchored right-side sub-nav on desktop, section-per-topic ("Current law" / "Personal import rules" / "Tobacco-derived vs synthetic" / "What's changing" / "Penalties" / "Resources"), heavy use of pull quotes from legislation, "Last updated: {date}" prominent

8. **How to Import** — step-by-step layout, each step has large Fraunces display number, headline, body, optional supporting image. Sidebar with "Recommended retailers"

9. **FAQ** — search input top, accordion items grouped by topic (Legal / Products / Importing / Use / Health), generous spacing between items

10. **404** — minimal: wordmark, display headline ("Page not found."), short body, single ghost link home

### 4. Responsive variants

Once desktop versions are approved, produce **tablet (768px)** and **mobile (375px)** variants for each page. Mobile must include the sticky bottom CTA on product detail and a full-screen sheet for the mobile nav (hamburger → full-screen, single-column nav list, large 24px type).

---

## Voice for any UI copy you generate

Direct, plain, knowledgeable. Speak to an adult who already knows the category.

✓ Good: "Nicotine pouches in New Zealand. Curated, verified, legally importable."
✓ Good: "Twelve ZYN flavours, all tobacco-derived and legal to import."
✗ Bad: "Welcome to your destination for premium oral nicotine!"
✗ Bad: "Check out our amazing selection!"

No exclamation marks. No "welcome". No "we believe". No "amazing", "incredible", "premium experience". No filler.

---

## Constraints (hard rules — do not violate)

- **No emojis anywhere.**
- **No exclamation marks in any copy.**
- **No image of a person putting a pouch in their mouth** (NZ Smokefree Act sensitivity).
- **No lifestyle props** — no hands holding cans, no scattered pouches, no "happy customer" stock imagery.
- **No gradients** on UI surfaces (a very subtle paper-grain texture on cream is fine).
- **No glassmorphism, glow effects, neon, or "modern startup template" tropes.**
- **No drop shadows** on UI. Use 1px borders or whitespace for separation.
- **No animated/decorative icons, auto-rotating carousels, parallax beyond 5% offset, or motion that distracts.**
- **No body text below 17px.**
- **All primary CTAs must use accent forest** (`#2C3E2E`).
- **All cards separated by 1px borders or whitespace** — never shadows.
- **All interactive elements ≥ 44×44px touch target.**
- **Generous whitespace** — when in doubt, add more.

---

## Imagery placeholders

- **Product photos**: clean white or cream backdrop, 1:1 crop, soft daylight, no props. Use neutral placeholder pouch cans.
- **Editorial / hero imagery**: tasteful adult, daylight or warm interior, no person-with-pouch. Use Unsplash placeholders (hand-pick — no stocky "diverse smiling adult" shots).
- **Brand logos**: placeholders are fine; official brand assets will replace them later.

---

## Tech stack the design must be compatible with

The dev side is **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Sanity CMS**, deployed on Vercel. Export the handoff bundle so Claude Code can map your design tokens directly to CSS variables and the Tailwind v4 config.

---

## Working method

1. **Confirm understanding**: Read this brief and the attached design plan. Before starting, tell me in 2-3 sentences what you understand the project to be. Flag anything ambiguous.
2. **Token sheet first**: Generate the design system reference — colour swatches, type specimens at every scale, button states. I review this before you proceed.
3. **Components**: Generate the 13 components in the listed order. Show me the first 3, get my green light, then proceed with the rest.
4. **Pages**: Generate the 10 pages in the listed order. Show me each one before moving to the next.
5. **Responsive**: Once all desktop pages are approved, generate tablet and mobile variants for each.
6. **Export**: Package everything as a **Claude Code handoff bundle**, with the design system exported as tokens compatible with Tailwind CSS v4 and CSS variables. Include component specs and page mockups in the bundle. The README should instruct Claude Code that the project uses Next.js 15 App Router, Tailwind v4, and Sanity CMS.

---

## Reminders if you start to drift

- We are designing the **NYT Cooking of nicotine pouches**, not a vape shop.
- Restraint is the entire point. If a page feels busy, strip it.
- The typography is the brand. Fraunces + Geist do the heavy lifting; don't add decorative elements to compensate.
- Editorial authority comes from confident type hierarchy and whitespace, not from "design features".
