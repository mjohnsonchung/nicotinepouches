# nicotinepouches.co.nz — Design Plan

**Hand this document to Claude (design mode), a designer, or any AI design tool.** It defines the visual identity, design system, and page-by-page direction. It pairs with `PLAN-nicotinepouches-DEV.md` — the development plan defines the structure, this defines the look and feel.

---

## 1. Brand Positioning

### 1.1 What we are

A **curated, legally-safe gateway** to nicotine pouches for New Zealand adults. We are not a retailer; we are an editorial-grade information and discovery service. Authority and trust are the entire value proposition.

### 1.2 What we are not

- A clickbait affiliate farm.
- A youth-oriented lifestyle brand.
- A vape shop. A dairy. A smoke shop.
- ZYN's TikTok feed.

### 1.3 Brand attributes

|               |                |
| ------------- | -------------- |
| Refined       | not loud       |
| Authoritative | not preachy    |
| Modern        | not trendy     |
| Clean         | not sterile    |
| Confident     | not aggressive |
| Knowledgeable | not academic   |

### 1.4 Voice

Direct, plain, knowledgeable. Speak to a smart adult who already knows what nicotine pouches are. Skip the basics in headers; surface them in body where helpful. No exclamation marks. No "hey there!". No "we believe...".

Examples:

- ❌ "Welcome to nicotinepouches.co.nz — your destination for premium oral nicotine!"
- ✅ "Nicotine pouches in New Zealand. Curated and verified for legal personal import."

- ❌ "Check out our amazing selection of ZYN flavours!"
- ✅ "Twelve ZYN flavours, all tobacco-derived and legal to import."

---

## 2. Visual Direction — Clean Scandi / Premium

### 2.1 References (mood)

- **Aesop** (typography, generous whitespace, restrained palette, considered photography)
- **Le Labo** (editorial seriousness applied to a consumer product)
- **Sennep / Vitsoe** (Swiss-influenced grid, quiet confidence)
- **Apple product pages** (clarity of information, generous scale)
- **Northerner UK** (category-appropriate, but we're going more refined)
- **Lyst, MR PORTER (product pages)** (clean product grids with editorial polish)
- **The New York Times Cooking** (article layout, generous reading rhythm)

What we are **not** referencing:

- ZYN.com (too commercial, too saturated)
- Smoke shop / vape shop aesthetics
- "Bro" lifestyle brands
- Heavy gradients, glassmorphism, "modern startup" templates

### 2.2 The one thing someone remembers

The **typography**. We will commit to a distinctive type pairing that signals editorial authority on first glance. Most competitors in this space use Inter or Roboto and look like every other affiliate site. We won't.

---

## 3. Logo Direction

**Launch with a typographic wordmark.** Designed logo can come later without SEO impact.

### 3.1 Options to test (in order of preference)

1. **Lowercase wordmark in a refined serif** — e.g., `nicotinepouches` set in Tiempos Headline, Söhne Mono Buch, or GT Sectra. Plays into editorial authority. Tight tracking. Possibly a small period or accent mark at the end.
2. **Lowercase wordmark in a premium grotesque** — e.g., Söhne Buch, ABC Diatype, or Migra. Slightly more modern, equally premium.
3. **Two-line stack** — `nicotine` / `pouches.co.nz` — only if balance works at small sizes.

### 3.2 Rules

- No icon, no mark, no emblem at launch.
- Wordmark always lowercase.
- Wordmark never italic.
- Two colours only: brand black on cream, or cream on brand black for inverted contexts.

### 3.3 Favicon

- Single letterform from the wordmark — likely the `n` — set in the display typeface, on the brand cream background. 32×32, 192×192, and SVG.

---

## 4. Colour Palette

Restrained. Three core neutrals, one quiet accent, one functional alert.

### 4.1 Tokens

```css
:root {
  /* Neutrals */
  --color-cream: #f6f2ea; /* primary background, warm off-white */
  --color-paper: #fbf8f1; /* card background, slightly lighter */
  --color-stone-100: #e8e2d5; /* dividers, subtle surface */
  --color-stone-300: #c2b9a6; /* borders, disabled */
  --color-stone-500: #8b8273; /* secondary text */
  --color-ink: #1a1816; /* primary text, near-black */
  --color-ink-soft: #2e2a26; /* less-emphasised dark text */

  /* Accent — pick ONE of these directions for launch (see 4.2) */
  --color-accent: #2c3e2e; /* Option A: deep forest green */
  /* --color-accent:    #1E2F4A; */ /* Option B: deep navy */
  /* --color-accent:    #5A2828; */ /* Option C: oxblood */

  --color-accent-soft: #e6ebe2; /* tint of accent for backgrounds */

  /* Functional */
  --color-alert: #8b2e2e; /* legal/strong warnings only */
  --color-success: #3b5f3d; /* rare; confirmations */
  --color-info: #4a5b70; /* informational notes */
}
```

### 4.2 Choosing the accent

Recommend **Option A — deep forest green**. Why:

- Differentiates from competitors (most use blue or red).
- Quietly evokes "natural / Scandinavian" without being cliché.
- Pairs beautifully with the cream neutral.
- Reads as serious and adult without being aggressive.

Confirm with the user before locking. The whole palette pivots on this choice.

### 4.3 Palette discipline

- **80% neutrals, 15% ink, 5% accent.** Accent is reserved for primary CTAs, key links, and the occasional editorial flourish. Not for backgrounds. Not for decorative shapes.
- No gradients on UI surfaces. (One exception: a very subtle paper-grain texture on the cream background is encouraged.)
- No drop shadows. Use 1px borders in stone tones for separation, or generous whitespace.

---

## 5. Typography

This is the strongest design lever. Commit hard.

### 5.1 Type pairing — locked

**Display / Headlines: Fraunces** (Google Fonts, free, variable font with `opsz`, `wght`, `SOFT`, and `WONK` axes).

- A contemporary serif with editorial character — distinctive without being eccentric.
- Used for: H1, H2, hero copy, product names, brand names, large pull quotes, large numerals (strength callouts).
- Settings: keep `SOFT` low (~30) and `WONK` off (0) for premium feel. Use `opsz` 144 at display sizes, `opsz` 14 at body if Fraunces ever appears in running text (it shouldn't, except for drop caps).

**Body: Geist** (Vercel, free via Google Fonts and `geist` npm package).

- Modern humanist grotesque, less common than Inter, ships naturally alongside Next.js.
- Used for: paragraphs, navigation, captions, UI text. Weight 400 default, 500 for emphasis, 600 sparingly.

**Monospace (accent use only): Geist Mono** (same family as Geist).

- For: numerical specs (strength in mg, pouches per can), code-like callouts in articles, the click-counter on the redirect interstitial.

**Loading**: Use `next/font` with `display: swap`, subset to `latin`, preload the three weights actually used (Fraunces 400/600, Geist 400/500/600). Self-host — no external font CDN fetches.

**Avoid at all costs:** Inter (default), Roboto, Open Sans, Lato, Montserrat, Poppins, Helvetica, Playfair Display, Cormorant Garamond, Space Grotesk. All are either generic or overused in this aesthetic lane.

### 5.2 Type scale (modular, 1.25 ratio)

```
Display L:    72px / 1.05 / -0.02em letter-spacing  (hero h1 desktop)
Display M:    56px / 1.08 / -0.015em
Display S:    40px / 1.1  / -0.01em                 (mobile hero)
H1:           48px / 1.1  / -0.01em
H2:           36px / 1.15 / -0.005em
H3:           28px / 1.2  / 0
H4:           22px / 1.25 / 0
H5:           18px / 1.3  / 0
Lead:         20px / 1.5  / 0                       (article intros)
Body:         17px / 1.6  / 0                       (default reading size)
Body S:       15px / 1.55 / 0
Caption:      13px / 1.45 / 0.01em
Eyebrow:      12px / 1.3  / 0.08em / uppercase      (kickers, category labels)
```

Generous line-heights are core to the premium feel. **17px / 1.6 for body** is non-negotiable; do not let anyone "tighten it for density".

### 5.3 Type rules

- One display font, one body font, one mono. No more.
- Hero headlines: never bold; rely on size for hierarchy.
- Body weight 400 (regular). Medium (500) for emphasis, semibold (600) only for strong UI labels. Bold rarely.
- **No italics in UI.** Italics allowed in long-form editorial body copy only (book titles, quotes, latin terms).
- Set numerals in the display face for strength callouts (e.g., "6 mg") to elevate product specs.

---

## 6. Layout & Spatial System

### 6.1 Grid

- Desktop: **12-column grid**, 80px outer margin, 32px gutter, max content width 1280px (wider for full-bleed images).
- Tablet (768-1023): 8-column, 48px margin, 24px gutter.
- Mobile (<768): 4-column, 20px margin, 16px gutter.

### 6.2 Spacing tokens (8px base)

```
--space-1:   4px
--space-2:   8px
--space-3:   12px
--space-4:   16px
--space-5:   24px
--space-6:   32px
--space-7:   48px
--space-8:   64px
--space-9:   96px
--space-10:  128px
--space-11:  160px
```

**Be generous.** Premium aesthetics live in whitespace. Section padding on desktop: minimum 96px top/bottom for major sections, 128-160px for landing-page hero zones.

### 6.3 Compositional principles

- **Asymmetry over centering.** Avoid centring everything; offset hero content to the left or follow a 7/5 split.
- **Editorial rhythm.** Articles read like a printed magazine, not a blog. Pull quotes, large captioned images, drop caps optional on featured articles.
- **One focal point per fold.** Don't compete for attention.
- **Generous lockups.** Product cards should breathe. Don't pack 6 across when 4 work better.

---

## 7. Imagery & Iconography

### 7.1 Product photography

- **Style**: clean white or cream backdrop, soft daylight feel, very minimal shadows.
- **Composition**: 1:1 square crop primary. 3/4 angle preferred for cans (label visible). Top-down secondary angle for openers.
- **Source**: where official brand assets exist, use them. Where not, source from primary retailer (Snusdaddy, Northerner) with attribution. Eventually shoot original.
- **Treatment**: no filters, no overlays, no "lifestyle" props (no hands holding the can, no scattered pouches).

### 7.2 Editorial photography (for guides / articles)

- Tasteful, adult, daylight or warm interior.
- Never youth-coded.
- Photographers / stock to consider: Unsplash collections curated by hand; better, commission a small NZ shoot once budget allows.
- Avoid: any imagery of people putting pouches in their mouths (UK ASA / NZ Smokefree Act sensitivity).
- Avoid: stock photos of "happy diverse smokers".

### 7.3 Iconography

- Custom or curated line icons, **1.5px stroke**, **24×24 grid**, rounded line caps.
- Used sparingly: navigation, filter chips, specs panel, footer.
- Recommended set: **Phosphor Icons (regular weight)** as base — has the right line quality, easy to extend.

### 7.4 No emojis, ever.

---

## 8. Motion

Subtle, intentional, never decorative.

### 8.1 Principles

- **Function before flair.** Motion confirms state changes; it does not entertain.
- **Easing**: `cubic-bezier(0.32, 0.72, 0, 1)` for almost everything (a "premium" curve).
- **Durations**: 200ms for micro-interactions (hover, button), 400ms for layout transitions, 600ms for page enter.

### 8.2 Where motion appears

- **Hover on product card**: image scales 1.02 over 300ms, subtle, no jitter.
- **Button hover**: background colour shifts, no scale.
- **Filter chips**: gentle pop on select.
- **Page transitions**: 200ms cross-fade. No slide-ins.
- **Hero**: optional 600ms staggered fade-up on first paint — only if it doesn't risk CLS.

### 8.3 Where motion does not appear

- Bouncing elements.
- Auto-rotating carousels.
- Parallax scrolling beyond 5% offset.
- Confetti, loaders with personality, hover tilts on cards.
- Animated emoji-style icons.

---

## 9. Component Library (high-level — Claude Code spec'd these in dev plan)

For each component, define visual states clearly. Build in Storybook if helpful.

### 9.1 Buttons

- **Primary**: accent background, cream text, 14px padding-y / 24px padding-x, 0 border-radius (or 2px max), uppercase tracking, 600 weight, size 14px.
- **Secondary**: 1px ink border, ink text, cream background.
- **Ghost**: ink text only, underline on hover.
- **Redirect CTA** (the "Buy at {Retailer}" button): primary style + small external-link icon to the right. This is the most-clicked element on the site; make it feel intentional.

### 9.2 Product card

- Image (1:1) on paper background.
- Brand name (eyebrow style, accent colour, uppercase 12px tracked).
- Product name (display face, 22px).
- Strength + flavour (body, stone-500).
- Price (mono, ink, small).
- Subtle hover state: 1px ink border appears, image scales 1.02.

### 9.3 Brand card

- Logo on cream surface.
- Brand name (display, 28px).
- One-line description.
- "View {Brand} pouches →" link.

### 9.4 Specs panel (on product pages)

- A clean key-value table.
- Each row: label (eyebrow style) + value (body, but numerals in display face for strength).
- Examples:
  - `STRENGTH` `6 mg / pouch`
  - `POUCHES PER CAN` `20`
  - `TOTAL NICOTINE PER CAN` `120 mg`
  - `FORMAT` `Slim`
  - `FLAVOUR` `Cool Mint`
  - `MANUFACTURER` `Swedish Match`
  - `NICOTINE SOURCE` `Tobacco-derived`

### 9.5 Filter UI

- Horizontal chip row on category pages (strength, flavour, format, brand).
- Selected chips: accent background, cream text.
- Unselected: 1px stone-300 border, ink text.
- Mobile: collapsible into a sheet that slides up from bottom.

### 9.6 Navigation

- Header: **sticky, slim** (64px tall). Wordmark left, primary nav centre or right, age-confirmation indicator bottom right.
- Nav links: body face, 15px, ink, no underlines except on hover.
- Mega menu on "Brands": grid of brand logos, organised by positioning (mainstream / strong / premium).
- Mobile: hamburger → full-screen sheet, large type, no animations.

### 9.7 Age gate (full-screen modal)

- Cream background, full-bleed.
- Wordmark top-centre.
- Display headline: "Are you 18 or over?"
- Body explaining the site's nature in 2-3 sentences.
- Two buttons stacked or side-by-side: "Yes, I'm 18+" (primary) and "I'm under 18" (ghost, smaller).
- Footer micro-copy: "By entering you confirm you are over 18 and have read our Terms."

### 9.8 Pre-redirect interstitial

- Same cream background.
- Top: "You're leaving nicotinepouches.co.nz"
- Below: small block summarising what you're about to do — name of retailer, NZD $1,000 personal import limit, tobacco-derived confirmation.
- Auto-redirect countdown (3 seconds, subtle).
- Manual "Continue to {Retailer} →" primary CTA.
- "Go back" ghost button.

### 9.9 Disclaimer panel (on every product page)

- Subtle inset block, accent-soft background, 1px accent border.
- Eyebrow label: "Legal note".
- Short text: "Not sold in New Zealand. Tobacco-derived nicotine — legal to personally import for adult use under NZ law. Keep your order under NZD $1,000."

---

## 10. Page-by-Page Briefs

### 10.1 Home (`/`)

- **Hero**: full-width, cream background, asymmetric left-aligned headline (60% width), 64-72px display type. Headline: "Nicotine pouches in New Zealand." Sub: "Curated, verified, legally importable." Below: two CTAs (primary "Browse brands", ghost "How to import"). Right side: a single hero image of 3 pouch cans stacked on a clean surface, paper background.
- **Strip below hero**: 4 small icon+label cells — "Tobacco-derived only", "Legal personal import", "Curated brands", "Updated NZ law tracker".
- **Brand wall**: 12 brand logos on cream, each clickable. Grid of 4×3 desktop, 2×6 mobile. Subtle hover state.
- **Strength navigator**: 4 large cards (Mild / Medium / Strong / Extra Strong) with mg range, each linking to category page. Number set in display face, very large.
- **Featured products**: 8 hand-curated products, 4-up grid.
- **Latest from the guide**: 3 article cards.
- **Legal status callout** (full-bleed band, accent-soft background): "NZ law update — the Cabinet has agreed in principle to allow nicotine pouch sales. Track the latest →" links to the regulation tracker article. This is content that signals authority and earns time-on-page.
- **Footer**: see 10.13.

### 10.2 Product detail (`/brands/[brand]/[product]/`)

- **Breadcrumb** top: Home / Brands / ZYN / Cool Mint 6mg.
- **Two-column desktop**, single-column mobile.
  - Left: image gallery, 3-4 images, primary square crop, thumbnails below. No carousel — show all on desktop.
  - Right: brand eyebrow, product name (display 40px), specs panel (Section 9.4), description (3-5 paragraphs), taste profile (short prose), primary CTA "Buy at Snusdaddy → NZ$X.XX", alternative retailers list below (2-3 alternatives with their prices), disclaimer panel.
- **Below the fold**: full-width review section (if reviews exist), then "More from ZYN" (4 related products), then "Guides about ZYN" (2-3 article cards), then "Compare to" (e.g. VELO Ice Cool 6mg).
- **Sticky CTA on mobile**: primary buy button stuck to bottom, full-width.

### 10.3 Brand index (`/brands/`)

- Hero: short headline, single sentence.
- Grid of brand cards (Section 9.3), 3-up desktop, 2-up tablet, 1-up mobile.
- Grouped by positioning: "Mainstream", "Strong & Extra Strong", "Premium / Niche".

### 10.4 Brand detail (`/brands/[brand]/`)

- Hero: brand logo large + brand origin (country, year), one-sentence positioning.
- Brand story: 2-3 paragraphs of editorial, possibly a single feature image.
- Filterable product grid (strength / flavour filters).
- "Articles about {Brand}" below.

### 10.5 Category — strength (`/strengths/[level]/`)

- Hero: huge typographic display of the mg range. Example for "Strong": display 120px "13-22 mg", subhead "Stronger nicotine pouches for established users."
- Editorial intro: 2-3 paragraphs about what this strength is for, who it suits.
- Product grid with brand/flavour filters.

### 10.6 Category — flavour (`/flavours/[flavour]/`)

- Same structure as 10.5, headline is the flavour name.
- Editorial intro: tasting notes, what to expect, popular flavours in this family.

### 10.7 Article / Guide (`/guides/[slug]/`)

- Hero: full-bleed image (16:9), category eyebrow, large display title, author + date + reading time.
- Body: **70 character max line length** (~660px content column), generous leading. Drop cap optional on featured.
- Custom blocks: pull quotes (large display face, accent rule on the left), product callouts (mini product card embedded inline), comparison tables, FAQ blocks, image with caption (full-bleed allowed).
- End of article: author bio block, related articles (3-up), related products (3-up).

### 10.8 Reviews (`/reviews/[slug]/`)

- Same as 10.7 but with structured rating section (taste, strength delivery, value, packaging) and our overall verdict at top.

### 10.9 Compare (`/compare/[a]-vs-[b]/`)

- Header: "ZYN vs VELO" — large display.
- Side-by-side product summary cards.
- Comparison table: spec-by-spec.
- Editorial verdict prose (1500-2500 words).
- Buy CTAs for each.

### 10.10 Legal status NZ (`/legal-status-nz/`)

- Anchored navigation on the right (desktop).
- Section per sub-topic: "Current law", "Personal import rules", "Tobacco-derived vs synthetic", "What's changing", "Penalties", "Resources".
- Heavy use of pull quotes from legislation.
- "Last updated: {date}" prominent.

### 10.11 How to import (`/how-to-import/`)

- Step-by-step layout (HowTo schema).
- Each step: large number in display face, headline, body, supporting image where helpful.
- Sidebar: "Recommended retailers" with affiliated links.

### 10.12 FAQ (`/faq/`)

- Search input at top (Cmd-K style or simple input).
- Grouped by topic: Legal, Products, Importing, Use, Health.
- Accordion items, generous spacing.
- FAQPage schema mandatory.

### 10.13 Footer

- Cream background, 1px stone-100 top border.
- 4 columns desktop: Brands (links to top 6 brands), Strengths, Guides (cornerstone articles), About (about/contact/privacy/terms/affiliate disclosure).
- Bottom strip: wordmark, "© 2026 nicotinepouches.co.nz · Tobacco-derived nicotine products. Not sold in NZ. We redirect to licensed overseas retailers for personal import.", small Search Console / accessibility statement link.

---

## 11. Responsive Strategy

### 11.1 Breakpoints

```
sm:    480px
md:    768px
lg:    1024px
xl:    1280px
2xl:   1536px
```

### 11.2 Mobile considerations

- Type scale shrinks but stays large for premium feel — H1 hero never below 40px.
- Hero images: aspect ratio shifts from 16:9 desktop to 4:5 mobile.
- Filter UI moves to bottom sheet, never inline horizontal scroll.
- Primary buy CTA on product pages: sticky bottom bar, full-width, 56px tall.
- Navigation: hamburger → full-screen sheet, single-column nav list, large 24px type.
- Touch targets: minimum 44×44px.

### 11.3 Test on real devices

- iPhone 13/14 (Safari), iPhone SE (small viewport), Pixel 7 (Chrome), iPad Mini (Safari portrait), iPad Pro (Safari landscape).

---

## 12. Accessibility

### 12.1 Standard: WCAG 2.1 AA

- Colour contrast: 4.5:1 for body text, 3:1 for large text.
- Focus states: 2px accent outline, 2px offset, never removed.
- Skip-to-content link, visible on focus.
- Semantic HTML: `<main>`, `<nav>`, `<article>`, `<aside>`, proper heading hierarchy.
- ARIA only where semantic HTML doesn't cover it.
- Form labels never visually hidden unless paired with `aria-label`.
- All images alt text from CMS — never empty unless decorative (and then `alt=""`).
- Motion respects `prefers-reduced-motion`.
- Keyboard navigation tested end-to-end.

### 12.2 Specific checks

- Age gate: keyboard accessible, traps focus inside, returns focus on close.
- Pre-redirect interstitial: countdown is announced to screen readers.
- Product cards: entire card a single link target with aria-labelledby pointing to product name.

---

## 13. Tokens — handoff to Claude Code

Below is the complete starting set of CSS variables. Claude Code should drop this into `globals.css` and reference via Tailwind config.

```css
:root {
  /* Colour */
  --color-cream: #f6f2ea;
  --color-paper: #fbf8f1;
  --color-stone-100: #e8e2d5;
  --color-stone-300: #c2b9a6;
  --color-stone-500: #8b8273;
  --color-ink: #1a1816;
  --color-ink-soft: #2e2a26;
  --color-accent: #2c3e2e;
  --color-accent-soft: #e6ebe2;
  --color-alert: #8b2e2e;
  --color-success: #3b5f3d;
  --color-info: #4a5b70;

  /* Typography */
  --font-display: 'Fraunces', Georgia, 'Times New Roman', serif;
  --font-body: 'Geist', system-ui, -apple-system, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, 'SF Mono', monospace;

  /* Type scale */
  --fs-display-l: 4.5rem;
  --fs-display-m: 3.5rem;
  --fs-display-s: 2.5rem;
  --fs-h1: 3rem;
  --fs-h2: 2.25rem;
  --fs-h3: 1.75rem;
  --fs-h4: 1.375rem;
  --fs-h5: 1.125rem;
  --fs-lead: 1.25rem;
  --fs-body: 1.0625rem;
  --fs-body-s: 0.9375rem;
  --fs-caption: 0.8125rem;
  --fs-eyebrow: 0.75rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;
  --space-9: 6rem;
  --space-10: 8rem;
  --space-11: 10rem;

  /* Layout */
  --max-content: 80rem; /* 1280px */
  --max-prose: 41.25rem; /* 660px */
  --gutter: 2rem;

  /* Borders */
  --border-1: 1px solid var(--color-stone-100);
  --border-1-strong: 1px solid var(--color-ink);
  --radius-0: 0;
  --radius-sm: 2px; /* used very rarely */

  /* Motion */
  --ease-premium: cubic-bezier(0.32, 0.72, 0, 1);
  --dur-fast: 200ms;
  --dur-base: 400ms;
  --dur-slow: 600ms;
}
```

---

## 14. Imagery sourcing — first batch

To populate launch:

- Brand logos: download from brand press kits (ZYN, VELO, On!) — note licensing.
- Product images: Snusdaddy, Northerner, Pouchland product pages have clean shots — credit and replace with original photography over time.
- Editorial hero imagery: commission a small NZ shoot at month 3 or 4 (one day, one photographer, ~15-20 lifestyle shots that aren't person-with-pouch). Until then, hand-pick from Unsplash with strict taste.

---

## 15. Brand do's and don'ts (quick reference)

**Do**

- Use whitespace generously
- Speak plainly and directly
- Show product clearly
- Cite legislation accurately
- Update content visibly (dates on articles)

**Don't**

- Use exclamation marks
- Show pouches near mouths
- Use stock imagery of "happy customers"
- Use gradients, glassmorphism, or trendy effects
- Promise health benefits
- Imply we sell anything

---

## 16. Final note for whoever executes this design

This brief errs on the side of restraint. That is the point. The category is full of loud, busy affiliate sites. The opportunity is to look like the **New York Times Cooking of nicotine pouches** — editorial, authoritative, calm. If anything in execution drifts toward "modern startup template", "Apple knockoff", or "vape shop", course-correct.

The single most important decision: pick the type pairing and stick with it through every page. The typography is the brand.

---

## 17. Using this plan with Claude Design

A companion file — **`BRIEF-claude-design.md`** — has been generated as a paste-ready intake brief for [Claude Design](https://claude.ai/design). Workflow:

1. Open claude.ai/design and start a new project.
2. Upload **this file** (`PLAN-nicotinepouches-DESIGN.md`) as a project attachment so Claude Design has the full system in context.
3. Paste the contents of **`BRIEF-claude-design.md`** as your opening message.
4. Work through the sequenced deliverables in the brief: wordmark → 13 components → 10 pages → responsive variants.
5. When approved, export as a **Claude Code handoff bundle**. The bundle, plus `PLAN-nicotinepouches-DEV.md`, is everything Claude Code needs to build.

The brief is the operational playbook for Claude Design; this document is the underlying design system reference. The two work together — Claude Design will need both.
