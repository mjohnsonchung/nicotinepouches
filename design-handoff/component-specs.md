# Component specs

Build in this order. Each component lives in `components/ui/` (primitive) or `components/site/` (composed of primitives + content). Fidelity targets are the matching HTML in `/design-system/Components-*.html` and `/pages/`.

All components must be:

- Server components by default. Client island only when interactivity is required (age gate, interstitial, accordion, filter, search, mobile nav).
- Typed with explicit props interfaces — no `any`.
- Keyboard accessible, focus-visible at 2px accent / 2px offset.
- ≥ 44 × 44 px touch target where interactive.

---

## 1. `<ButtonPrimary>`

Accent forest fill, cream text, 0 radius (or 2px max), uppercase 12px tracked 0.08em, Geist 600 weight. Padding: 14–18px Y / 24–32px X. Min-height 56px. External-link icon ↗ optional via `external` prop.

States: default · hover (background → `--color-accent-hover`) · focus-visible (2px accent ring, 2px offset) · disabled (`--color-stone-300` background, cream text, no pointer).

```tsx
<ButtonPrimary href="/out/snusdaddy/zyn-cool-mint-6mg" external>
  Buy at Snusdaddy → NZ$ 14.20
</ButtonPrimary>
```

## 2. `<ButtonSecondary>`

1px ink border, ink text, cream fill. Same dimensions as primary. Hover: ink fill + cream text.

## 3. `<ButtonGhost>`

Ink text only, no border by default, 1px underline (`text-underline-offset:3px`). Hover: underline thickens to 2px and gap to arrow widens 12→20px over 400ms.

## 4. `<RedirectCTA>` (the most-clicked element on the site)

Primary style + small external-link icon right. **Always** routes through `/out/[retailer]/[product]` — never directly off-site. Renders retailer name, indicative NZ price, and an arrow. On product detail, also appears as the mobile sticky bottom bar (`<MobileStickyCTA>`).

```tsx
<RedirectCTA retailer="Snusdaddy" productSlug="zyn-cool-mint-6mg" priceNZD={14.2} fastest />
```

## 5. `<ProductCard>`

1:1 image on paper background, brand eyebrow (Geist mono 10–12px tracked 0.08em accent), product name (Fraunces 22px), strength + flavour subline (15px body, stone-500), mono price small. Hover: 1px ink border fades in (300ms), image scales 1.02 (300ms). The entire card is one link with `aria-labelledby` pointing at the product name.

Props: `product` (Sanity type), `variant?: 'standard' | 'compact'`, `priority?: boolean` (for above-fold LCP image).

## 6. `<BrandCard>`

Logo (display 28–36px Fraunces or supplied SVG) on cream, brand name, one-line description, "View {Brand} pouches →" ghost-style link. 1px border. Hover: border darkens to ink.

## 7. `<SpecsPanel>` — product detail

Key-value table. Each row: label (eyebrow) + value (body). Numerals in Fraunces for strength callouts. Render with `<dl>`. Reference rows:

```
STRENGTH                 6 mg / pouch
POUCHES PER CAN          20
TOTAL NICOTINE PER CAN   120 mg
FORMAT                   Slim
FLAVOUR                  Cool Mint
MANUFACTURER             Swedish Match
NICOTINE SOURCE          Tobacco-derived
```

Pull data from Sanity. Format the strength row with Fraunces for the number ("6 mg") via a `<NumeralDisplay>` helper.

## 8. `<FilterChip>` + `<FilterRow>`

Single chip: 1px `--color-stone-300` border + ink text default; accent fill + cream text when selected. Min-height 36px. The row contains chip groups labelled with eyebrows (Strength · Flavour · Format · Brand). On mobile, the row collapses into a bottom-sheet — `<FilterSheet>` — that slides up; never a horizontal scroll. Selection state in URL search params (`?strength=6-12&flavour=mint`).

## 9. `<DisclaimerPanel>`

Inset block, `--color-accent-soft` background, 1px `--color-accent` border. Eyebrow "Legal note". Body:

> Not sold in New Zealand. Tobacco-derived nicotine — legal to personally import for adult use under NZ law. Keep your order under NZD $1,000.

Renders on every product detail page above the fold.

## 10. `<AgeGate>` (client island)

Full-screen modal, cream background, focus-trapped. Wordmark top-centre, display headline "Are you 18 or over?", 2–3 sentence body explaining the site, two CTAs: "Yes, I'm 18+" (primary) / "I'm under 18" (ghost). Footer micro-copy linking Terms.

State: confirmation stored in `localStorage` (`np_age_confirmed` = ISO timestamp). Re-prompt after 30 days. Server-side: middleware checks the cookie variant for SSR'd pages that need it.

## 11. `<PreRedirectInterstitial>` — route `/out/[retailer]/[product]`

Server-rendered route, 3-second client countdown via `useEffect`. Same cream background. Layout:

```
You are leaving nicotinepouches.co.nz
─────────────────────────────────────
Retailer:   Snusdaddy
Price:      NZ$ 14.20 (indicative)
Confirms:   Tobacco-derived nicotine · personal import under 50 g

Auto-continue in 3 · or click below

[Continue to Snusdaddy →]   <- primary
Go back                     <- ghost
```

Track click event to analytics before redirect. Manual "Continue" and "Go back" both always work — never gate them behind the countdown.

## 12. `<Header>`

Slim 64px sticky, wordmark left, nav centre (Browse / Brands / By strength / By flavour / Guides / Legal status), search right (240–280px, 1px stone-300 border, paper background). The `<NavToggle>` hamburger appears at ≤ 768px (CSS-controlled).

Mobile nav: hamburger opens `<NavSheet>` — full-screen cream, 32px Fraunces links (numbered with mono eyebrows), close button top-right, Esc to close, focus-trapped. Reference: `/pages/mobile-nav.js`.

## 13. `<Footer>`

4-column desktop (Browse / Learn / About / lead block with wordmark + tagline). Cream background. 1px stone-100 top border, ink fill below. Bottom strip: wordmark · copyright line · R18 reminder · NZBN.

On mobile: collapses to 1-column, all columns left-aligned.

---

## Also (not in the original list, but used on every page)

### `<HeadStrip>`

R18 strip across the very top — ink fill, cream text, mono 10px tracked. `<R18Badge>` left, then "Contains nicotine — addictive. Adult use only. Not for sale to under-18s." Never hidden. Never animated.

### `<Breadcrumb>`

Mono 11px tracked 0.06em, stone-500 path with ink last item. Slash separators with 0.5 opacity. Truncates with `…` on mobile if more than 2 levels.

### `<MobileStickyCTA>`

Product detail only. Fixed bottom, 56px tall, accent fill. Shows retailer + product name + price + arrow. Renders only at `(max-width: 768px)` via CSS. Body gets `has-mobile-cta` class which reserves bottom padding.

### `<PullQuote>` — article body

Display face (Fraunces 32–36px italic), 2px accent rule on the left, citation in mono eyebrow style underneath.

### `<InlineProduct>` — article body

Mini product card embedded in flow: 100px image · brand+name+sub · price + arrow. 1px stone-100 border that darkens to ink on hover.

### `<FAQAccordion>`

`<details>` element styled: Fraunces 22px summary, `+` / `−` indicator in accent, 1px stone-100 between items. No JS needed — use the native element.

### `<TimelineEntry>` — legal status

date · title · body · status tag (Passed / Current / Tracking / Confirmed). Status colours: passed → accent border, current → accent fill cream text, tracking → stone, confirmed → accent. See `/pages/07-Legal-Status-NZ.html` for the canonical render.
