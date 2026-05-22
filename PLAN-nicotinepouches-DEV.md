# nicotinepouches.co.nz — Development Plan

**Hand this document to Claude Code.** It contains everything needed to build the site end-to-end. Read it fully before starting; the architectural decisions in Sections 2–7 cascade through everything else.

---

## 1. Strategic Context (read first)

### 1.1 Business model

- New Zealand prohibits the **commercial sale** of nicotine pouches but **permits personal import** of tobacco-derived nicotine pouches by individuals for their own use.
- The site does **not sell**. It is a curated discovery and information service that redirects users to overseas retailers (Snusdaddy, Snusdirect, Northerner, Nicokick, Pouchland, Nicoprof) where users place their own personal-import orders.
- Revenue model = affiliate commissions on redirected clicks.
- Long-term goal: when commercial sale becomes legal in NZ, flip the site to a direct e-commerce store via Stripe + Shopify. Build the architecture so this flip is mechanical, not a rewrite.

### 1.2 Critical legal constraint — bake into the data model

- **Tobacco-derived nicotine** = legal to personal-import. ZYN, VELO, On!, Pablo, Killa, White Fox, Skruf, Loop, Nordic Spirit, Siberia, ACE, ALP, Rogue all use tobacco-derived nicotine.
- **Synthetic nicotine** = illegal to import for personal use unless for therapeutic purposes (Ministry of Health / Medsafe).
- The site **must only list and link to tobacco-derived products**. The `nicotineSource` field is a hard filter applied everywhere products surface. Listing a synthetic product is a compliance failure.
- Personal-import order value cap: **NZD $1,000** per shipment. Surface this in import guidance content.
- Age gate: **18+**.

### 1.3 The strategic goal

SEO authority. We are building a site that ranks top 3 in NZ for "nicotine pouches", "snus NZ", "ZYN NZ", "buy nicotine pouches NZ", and the long tail by the time the law changes. Every architectural and content decision is in service of that goal. Speed, crawlability, schema markup, internal linking, and content depth are not optional.

---

## 2. Tech Stack

| Layer          | Choice                                                        | Why                                                                                                  |
| -------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Framework      | **Next.js 15 (App Router) + TypeScript**                      | SSG/ISR for SEO, best-in-class Core Web Vitals, easy Vercel deploy, simple to bolt commerce on later |
| Styling        | **Tailwind CSS v4** + CSS variables for design tokens         | Fast iteration, matches design system handoff in Section 20                                          |
| CMS            | **Sanity** (hosted)                                           | Flexible schema, great DX, GROQ queries, image pipeline included                                     |
| Database       | **Neon Postgres** (serverless)                                | For click logs, redirect analytics, future user accounts                                             |
| ORM            | **Drizzle**                                                   | Lightweight, edge-compatible, type-safe                                                              |
| Hosting        | **Vercel**                                                    | Best Next.js host, edge functions, ISR support                                                       |
| DNS / WAF      | **Cloudflare** (proxied)                                      | DDoS protection, rate limiting on `/go/*` redirects                                                  |
| Analytics      | **Plausible** (primary) + **GA4** (secondary, behind consent) | Plausible is privacy-friendly and good enough; GA4 for parity with affiliate retailer attribution    |
| Search Console | Google Search Console + Bing Webmaster                        | Mandatory from day one                                                                               |
| Email          | **Resend** + **React Email**                                  | Transactional (admin alerts, future commerce). No newsletter at launch (per user direction)          |
| Monitoring     | **Sentry** (errors) + **Vercel Analytics** (RUM)              | Core Web Vitals tracking is non-negotiable for SEO                                                   |

**Do not** use: WordPress, plain HTML, Webflow, Shopify-as-frontend. The chosen stack is the right tradeoff between SEO ceiling, dev velocity, and commerce-flip flexibility.

---

## 3. Domain & DNS

### 3.1 Domains

- `nicotinepouches.co.nz` — **primary**, canonical
- `nicotinepouch.co.nz` (when purchased) — **301 redirect** at apex + www to primary
- `snus.co.nz` — **parked**, no DNS pointing to this project yet (separate project later)
- `upperdeckies.co.nz` — not in scope

### 3.2 DNS configuration (via Cloudflare)

```
A     @     76.76.21.21 (Vercel; or use ALIAS/CNAME flattening)
CNAME www   cname.vercel-dns.com
TXT   @     (Vercel verification)
TXT   @     v=spf1 include:_spf.resend.com ~all
TXT   _dmarc v=DMARC1; p=quarantine; rua=mailto:dmarc@nicotinepouches.co.nz
MX    @     (Cloudflare email routing OR Google Workspace if budget)
```

### 3.3 301 strategy for the singular domain

- Register `nicotinepouch.co.nz`, point to Cloudflare.
- Page Rule / Bulk Redirect: `*nicotinepouch.co.nz/*` → `https://nicotinepouches.co.nz/$2` (301).
- Set up before any backlinks accidentally point at the singular variant.

### 3.4 Canonical host

- Force `https://nicotinepouches.co.nz` (no www, no http). All other variants 301.
- `<link rel="canonical">` on every page.

---

## 4. Information Architecture & URL Structure

URL structure is set in stone at launch. Changing it later costs SEO. Get it right now.

```
/                                            # Home
/brands/                                     # All brands index
/brands/[brand-slug]/                        # e.g. /brands/zyn/
/brands/[brand-slug]/[product-slug]/         # e.g. /brands/zyn/cool-mint-6mg/
/strengths/                                  # Strength taxonomy index
/strengths/mild/                             # 3-6mg
/strengths/medium/                           # 7-12mg
/strengths/strong/                           # 13-22mg
/strengths/extra-strong/                     # 22mg+
/flavours/                                   # Flavour taxonomy index
/flavours/mint/                              # etc.
/guides/                                     # Editorial hub
/guides/[article-slug]/                      # Long-form articles
/reviews/                                    # Reviews hub
/reviews/[product-slug]/                     # Per-product reviews
/news/                                       # News updates (NZ regulation, brand launches)
/news/[article-slug]/
/compare/                                    # Comparison tool / pages
/compare/[a]-vs-[b]/                         # e.g. /compare/zyn-vs-velo/
/legal-status-nz/                            # Cornerstone legal page
/how-to-import/                              # Cornerstone import guide
/faq/                                        # FAQ with FAQPage schema
/about/
/contact/
/privacy/
/terms/
/affiliate-disclosure/
/go/[product-slug]/                          # Tracked redirect endpoint (noindex)
/api/click                                   # Click logging endpoint
/sitemap.xml                                 # Sitemap index
/sitemap-pages.xml                           # Static pages
/sitemap-products.xml                        # Products
/sitemap-articles.xml                        # Articles
/sitemap-brands.xml                          # Brands
/robots.txt
```

**Slug rules**: kebab-case, lowercase, no dates, no IDs, no trailing words like "buy" or "online". Slugs are immutable post-publish (set up redirects table for any future renames).

---

## 5. SEO Infrastructure (the most important section)

### 5.1 Rendering strategy

- **Brand pages, product pages, taxonomy pages**: SSG (static generation at build) with **ISR revalidation every 1 hour**.
- **Articles, guides, news**: SSG with **on-demand revalidation** (webhook from Sanity on publish).
- **Home**: SSG with 5-minute ISR.
- **Search results**: SSR (dynamic).
- **Redirect endpoints** (`/go/*`): server-side, 302, no rendering.

### 5.2 Metadata

Every page exports `generateMetadata()` returning:

- `title` (50-60 chars, brand and category-specific templates)
- `description` (150-160 chars)
- `canonical`
- `openGraph` (type, title, description, image 1200×630, locale `en_NZ`)
- `twitter` (card: summary_large_image)
- `alternates.hreflang` = `en-NZ` (single locale)

Title templates:

- Home: `Nicotine Pouches NZ | Buy ZYN, VELO & More — Legally Imported`
- Brand: `{Brand} Nicotine Pouches NZ — All Strengths & Flavours`
- Product: `{Product Name} — {Strength}mg | Buy in NZ via Personal Import`
- Article: `{Article Title} | Nicotine Pouches NZ`
- Category: `{Strong} Nicotine Pouches NZ — {3} Mg to {22} Mg`

### 5.3 Schema.org JSON-LD (mandatory, on every relevant page)

- **Organization** (sitewide, in root layout)
- **WebSite** with `SearchAction` (sitewide)
- **Product** on every product page (name, image, brand, description, sku, `offers` with `priceCurrency: NZD`, `availability: InStock` from retailer feed if available, `seller` ref to overseas retailer)
- **Brand** on brand pages
- **Article** on guides/news/reviews
- **Review** + **AggregateRating** where applicable (only if real reviews exist — never fake)
- **FAQPage** on FAQ and any page with Q&A
- **BreadcrumbList** on every non-home page
- **HowTo** on the import guide

Test every schema with Google's Rich Results Test before launch.

### 5.4 Sitemaps

- Generated dynamically from CMS at build / on-revalidate.
- Sitemap index at `/sitemap.xml` referencing the four child sitemaps.
- `lastmod` field populated from CMS `_updatedAt`.
- Submit to Search Console + Bing on launch.

### 5.5 robots.txt

```
User-agent: *
Allow: /
Disallow: /go/
Disallow: /api/
Disallow: /admin/
Disallow: /studio/
Sitemap: https://nicotinepouches.co.nz/sitemap.xml
```

Allow Googlebot, Bingbot, and major search engines. Block obvious scrapers later (GPTBot, CCBot, etc.) once content is mature — but **allow them at launch** to seed AI search engines (ChatGPT, Perplexity) with our content. The user can decide later if to block.

### 5.6 Internal linking patterns

- Every product page links: brand page, 4 related products (same brand or similar strength/flavour), 1-2 relevant guide articles, breadcrumb chain.
- Every article links: 3-5 relevant products, 2-3 related articles, glossary terms via auto-linking.
- Build a glossary auto-linker: terms like "tobacco-derived nicotine", "nicotine strength", "personal import" auto-link to definitive pages on first occurrence per page.
- Home page surfaces: hero, featured brands (8-12), strength navigation, flavour navigation, latest guides, popular products.

### 5.7 Core Web Vitals targets

- **LCP** < 2.0s (target), 2.5s (max)
- **INP** < 200ms
- **CLS** < 0.1
- **TTFB** < 0.6s

Means: preloaded fonts, `next/image` for everything, no layout shift from late-arriving content, lazy-loaded below-fold images, no render-blocking third-party scripts in the head, age gate must not block LCP (render server-side, hydrate after).

### 5.8 Images

- Source images stored in Sanity, served via Sanity CDN with `next/image` loader.
- AVIF + WebP, lazy by default, eager only for hero LCP image.
- All product images: 1:1 aspect, transparent or pure white background.
- Alt text required in CMS schema (no save without it).

---

## 6. Sanity CMS Schema

### 6.1 Core documents

```ts
// Brand
{
  _type: 'brand',
  name: string,
  slug: { current: string },
  country: string,                   // e.g. "Sweden"
  manufacturer: string,              // e.g. "Swedish Match"
  description: portableText,
  logo: image,
  heroImage: image,
  website: url,
  ownedBy: string,                   // parent company
  foundedYear: number,
  positioning: 'mainstream' | 'premium' | 'extra-strong' | 'budget',
  seo: { metaTitle, metaDescription, ogImage }
}

// Product
{
  _type: 'product',
  name: string,
  slug: { current: string },
  brand: reference<brand>,
  nicotineSource: 'tobacco-derived' | 'synthetic',  // HARD FILTER — only "tobacco-derived" ever publishes
  strengthMg: number,
  strengthCategory: 'mild' | 'medium' | 'strong' | 'extra-strong',
  format: 'slim' | 'regular' | 'super-slim' | 'mini',
  flavourNotes: array<reference<flavour>>,
  primaryFlavour: reference<flavour>,
  pouchesPerCan: number,
  weightPerPouchG: number,
  totalNicotinePerCanMg: number,     // computed: strength × pouches
  description: portableText,
  tasteProfile: portableText,
  images: array<image>,
  primaryImage: image,
  affiliateLinks: array<{
    retailer: reference<retailer>,
    url: url,                        // raw URL with affiliate tag
    priceNzd: number,                // approximate, manually maintained
    priceCurrency: string,
    inStock: boolean,
    lastChecked: datetime
  }>,
  primaryRetailer: reference<retailer>,
  releasedYear: number,
  publishStatus: 'draft' | 'published' | 'archived',
  seo: { metaTitle, metaDescription, ogImage }
}

// Flavour
{
  _type: 'flavour',
  name: string,
  slug: { current: string },
  category: 'mint' | 'fruit' | 'citrus' | 'berry' | 'coffee' | 'tobacco' | 'spice' | 'other',
  description: portableText,
  heroImage: image
}

// Retailer
{
  _type: 'retailer',
  name: string,                      // "Snusdaddy", "Northerner"
  slug: { current: string },
  baseUrl: url,
  affiliateProgram: string,
  affiliateTagParam: string,         // ?ref=xxx
  affiliateTagValue: string,
  shipsToNz: boolean,
  averageShippingDays: string,
  acceptsNzCustomers: boolean,
  commissionRate: number,            // for internal tracking
  notes: portableText
}

// Article (guides, reviews, news share this with a `category` field)
{
  _type: 'article',
  title: string,
  slug: { current: string },
  category: 'guide' | 'review' | 'news' | 'comparison',
  author: reference<author>,
  excerpt: text,
  hero: image,
  body: portableText,                // with custom blocks for product callouts, comparison tables, FAQ blocks
  relatedProducts: array<reference<product>>,
  relatedArticles: array<reference<article>>,
  tags: array<string>,
  publishedAt: datetime,
  updatedAt: datetime,
  readingTimeMinutes: number,
  seo: { metaTitle, metaDescription, ogImage },
  faqs: array<{ question, answer }>  // optional FAQ block for FAQPage schema
}

// Author
{
  _type: 'author',
  name: string,
  slug: { current: string },
  bio: portableText,
  avatar: image,
  credentials: string                // builds E-E-A-T
}

// Glossary term (for auto-linking)
{
  _type: 'glossaryTerm',
  term: string,
  aliases: array<string>,
  slug: { current: string },
  definition: portableText
}

// Page (for legal, about, contact, etc.)
{
  _type: 'page',
  title: string,
  slug: { current: string },
  body: portableText,
  seo: { ... }
}

// SiteSettings (singleton)
{
  _type: 'siteSettings',
  siteName: string,
  defaultMetaDescription: text,
  defaultOgImage: image,
  socialLinks: { ... },
  ageGateText: portableText,
  redirectInterstitialText: portableText,
  globalDisclaimer: portableText
}
```

### 6.2 Validation rules

- `Product`: cannot publish if `nicotineSource !== 'tobacco-derived'`. Make this a Sanity validation rule that blocks publish, with red error text explaining the legal reason.
- `Product`: cannot publish without `primaryImage`, `primaryRetailer`, at least one affiliate link.
- `Brand`: cannot publish without `logo`.
- `Article`: cannot publish without `excerpt`, `hero`, `author`.

### 6.3 Sanity Studio customisation

- Custom dashboard widget showing: count of unpublished drafts, products without recent price check (>30 days), articles ready to update.
- Custom desk structure: group by Brand → Product, Articles by Category, etc.

---

## 7. Affiliate / Redirect Tracking Layer

This is the revenue engine. Build it carefully.

### 7.1 Flow

1. User clicks "Buy at {Retailer}" on a product page.
2. Frontend opens `/go/{product-slug}?retailer={retailer-slug}` in a new tab (`target="_blank" rel="nofollow sponsored noopener"`).
3. `/go/[slug]` is a Next.js route handler (edge runtime):
   - Look up product and retailer.
   - Insert click row into `clicks` table (Drizzle/Neon).
   - Append affiliate params + UTM (`utm_source=nicotinepouches.co.nz`, `utm_medium=affiliate`, `utm_campaign={product-slug}`).
   - Return a small HTML page (the **pre-redirect interstitial**) that:
     - Confirms 18+
     - Confirms tobacco-derived / legal personal import
     - States "you are leaving nicotinepouches.co.nz and will be redirected to {retailer}"
     - Auto-redirects after 3s (with manual "Continue" button)
4. On manual click or auto-timer, browser navigates to final URL.

**Alternative simpler flow** (consider if interstitial hurts conversion): server-side 302 directly, but log the click and rely on the global age gate + per-product disclaimer banner above the CTA.

Recommend launching with the **interstitial** version because it materially reduces legal exposure. Measure conversion. Iterate.

### 7.2 Database schema (Drizzle)

```ts
clicks: {
  id: uuid (pk),
  productSlug: text,
  productId: text,                 // Sanity _id
  retailerSlug: text,
  retailerId: text,
  destinationUrl: text,
  referrer: text,
  userAgent: text,
  ip: text,                        // hashed if storing for analytics, raw discard
  country: text,                   // from Cloudflare CF-IPCountry header
  sessionId: text,                 // first-party cookie
  utmSource: text,
  utmMedium: text,
  utmCampaign: text,
  createdAt: timestamp
}

dailyAggregates: {
  date: date,
  productSlug: text,
  retailerSlug: text,
  clicks: integer,
  uniqueClicks: integer
}
```

Aggregation runs nightly via Vercel Cron — keep raw `clicks` for 90 days, then prune. Aggregates retained indefinitely.

### 7.3 Admin dashboard (Phase 4)

Simple internal page at `/admin/clicks` (basic auth or magic link via Resend):

- Daily/weekly click totals
- Top products by clicks
- Top retailers
- Conversion rate placeholders (until affiliate APIs wired up)

### 7.4 Affiliate API integrations (Phase 6 — defer at launch)

- Haypp Group (Northerner / Nicokick) — investigate affiliate program; reach out.
- Snusdaddy — direct partnership / affiliate.
- Snusdirect — direct partnership / affiliate.
- Where APIs exist, pull conversion data nightly into `conversions` table and join on `clicks.sessionId`.

---

## 8. Age Gate

### 8.1 Behaviour

- First visit: full-screen modal blocking content, "I am 18 or over" + "I am under 18 (leave)" buttons.
- Decision stored in `age_verified` cookie (1 year expiry, HttpOnly false because client-checked, Secure, SameSite=Lax).
- Search-engine bots (detected by user-agent) bypass the gate — they see content directly. This is necessary for crawling. Verify against Google's [list of crawlers](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot) and use reverse-DNS verification.
- "Under 18" button: redirects to a "come back when you're 18" page with link to NZ smoking cessation resources.

### 8.2 Implementation

- Server-side cookie check in root layout.
- If bot user-agent: skip gate.
- If no cookie and not bot: render gate component (server-rendered, no layout shift — pre-rendered with `display: none` until JS hydrates if cookie absent).

### 8.3 Compliance content within the gate

- "This site shows information about tobacco-free nicotine products. These products are not sold in New Zealand. We redirect you to overseas retailers where you can personally import for your own use (legal for tobacco-derived products under NZ law)."
- Links to Privacy Policy + Terms.

---

## 9. Page Templates (what to build, in priority order)

### 9.1 P0 (must ship at launch)

1. **Home** — hero, "what we do" strip, brand wall (logos linking to brand pages), strength navigator, flavour navigator, featured products, latest 3 guides, trust strip (legal status callout)
2. **Product detail** — hero image gallery, key specs panel (strength, format, flavour, pouches/can), description, taste profile, "Buy at {primary retailer}" primary CTA, alternative retailers list, legal disclaimer, related products (4), schema markup
3. **Brand index** — grid of all brands
4. **Brand detail** — brand story, product grid filterable by strength/flavour, related articles
5. **Category pages** (strengths, flavours) — filterable product grids
6. **Article / Guide template** — long-form, readable, rich content blocks (product callouts, comparison tables, FAQ blocks)
7. **Legal Status NZ** (cornerstone page)
8. **How to Import** (cornerstone page)
9. **FAQ**
10. **About, Privacy, Terms, Affiliate Disclosure, Contact**
11. **Age gate component**
12. **Pre-redirect interstitial**
13. **404 + 500**

### 9.2 P1 (within 30 days of launch)

- Reviews template
- Comparison pages (`/compare/zyn-vs-velo/` style)
- Search results (Sanity-powered, or Algolia if budget)
- News template

### 9.3 P2 (later)

- User accounts (for the commerce flip)
- Wishlist / saved products
- Strength calculator / "find my pouch" quiz

---

## 10. Content Taxonomy (for the CMS to seed)

### 10.1 Brands at launch (all tobacco-derived — verify each individually before publishing)

ZYN, VELO, On!, Pablo, Killa, White Fox, Skruf, Loop, Nordic Spirit, Siberia, ACE, ALP, Rogue, 77, Volt, FRE.

### 10.2 Strengths

- Mild: 3-6 mg
- Medium: 7-12 mg
- Strong: 13-22 mg
- Extra strong: 22 mg+

### 10.3 Flavour categories

Mint, citrus, berry, fruit, coffee, tobacco taste, spice, dessert, original/unflavoured.

### 10.4 Formats

Slim, regular, super-slim, mini.

---

## 11. Product Seed Pipeline

A research-and-seed pipeline that automatically populates Sanity with brands, products, and images by scraping overseas retailers. Runs locally (Node + TypeScript), **not in production**. Slots between Phase 1 (CMS schemas live) and Phase 2 (templates) of Section 16.

### 11.1 Purpose

1. Scrape retailer product pages.
2. Normalise product data into a strict JSON schema.
3. Download product images locally.
4. Output a review file for human approval.
5. On approval, push to Sanity as **drafts** (never auto-publishes).

### 11.2 Hard rules

1. **Never auto-publish.** All seeded products go in as `draft` regardless of completeness. Publishing is a manual decision in Sanity Studio.
2. **Never bypass the `nicotineSource` filter.** Every product must have an explicit `tobacco-derived` or `synthetic` classification. If the source page doesn't make it determinable, mark as `unknown` and route to a separate flag file — do not import into Sanity.
3. **Never hotlink images.** Every image is downloaded, stored in `/scripts/seed/output/assets/{brand-slug}/`, and uploaded to Sanity's asset pipeline at seed time.
4. **Idempotent.** Running the script twice does not create duplicates. Use deterministic `_id`s derived from `{brand-slug}-{product-slug}`.
5. **Rate-limit retailer requests.** Minimum 2 seconds between requests to the same hostname. Identify with a custom user-agent: `nicotinepouches-seed/1.0 (+https://nicotinepouches.co.nz/contact)`. Respect `robots.txt`.
6. **Manual confirmation before each network phase.** Script must prompt before scraping, before downloading, before uploading. No long unattended runs.

### 11.3 Pipeline architecture

```
/scripts/seed/
  index.ts                   # CLI entry — orchestrates the pipeline
  /sources/
    snusdaddy.ts             # Per-retailer scraper module
    northerner.ts
    nicokick.ts
    pouchland.ts
    snusdirect.ts
  /lib/
    fetchers.ts              # Rate-limited HTTP, retry logic, UA header
    normalisers.ts           # Raw retailer data → canonical Product shape
    classifier.ts            # Tobacco-derived vs synthetic heuristics
    image-pipeline.ts        # Download, hash, dedupe, basic validation
    sanity-uploader.ts       # Push to Sanity as drafts
    review-writer.ts         # Emit JSON review files
  /input/
    brands.json              # Brands to seed (you edit this)
    retailer-urls.json       # Per-brand retailer URLs to scrape
  /output/
    raw/                     # Raw scraped HTML/JSON per brand (debug)
    review/                  # Human-review JSON files
    flagged/                 # nicotineSource=unknown or other anomalies
    assets/                  # Downloaded images per brand
  /logs/
    seed-{timestamp}.log
  /__tests__/                # Classifier and normaliser tests
```

### 11.4 CLI commands

```bash
# Stage 1 — scrape and normalise
pnpm seed:scrape --brand=zyn               # one brand
pnpm seed:scrape --all                     # all brands in brands.json

# Stage 2 — review (opens the JSON in $EDITOR for manual check)
pnpm seed:review --brand=zyn

# Stage 3 — download images (only after review approved)
pnpm seed:images --brand=zyn

# Stage 4 — push to Sanity as drafts (only after images downloaded)
pnpm seed:push --brand=zyn

# Convenience — runs 1→4 with prompts between each
pnpm seed --brand=zyn

# Dry run anything
pnpm seed:push --brand=zyn --dry-run
```

Each stage writes a status file. A later stage refuses to run if the previous stage hasn't completed cleanly for that brand.

### 11.5 Input files

`/scripts/seed/input/brands.json`:

```json
[
  {
    "slug": "zyn",
    "name": "ZYN",
    "manufacturer": "Swedish Match",
    "country": "Sweden",
    "ownedBy": "Philip Morris International",
    "foundedYear": 2014,
    "positioning": "mainstream",
    "defaultNicotineSource": "tobacco-derived",
    "officialWebsite": "https://www.zyn.com"
  }
]
```

`defaultNicotineSource` is the brand-level default applied unless a specific product overrides it. It does **not** bypass classification — every product still runs through the classifier and must agree with the default or be flagged.

`/scripts/seed/input/retailer-urls.json`:

```json
{
  "zyn": [
    { "retailer": "snusdaddy", "url": "https://www.snusdaddy.com/nicotine-pouches/zyn/" },
    { "retailer": "northerner", "url": "https://www.northerner.com/uk/all-nicotine-pouches/zyn" }
  ]
}
```

Start with 3-5 brands × 2 retailers each for the first run. Expand once the pipeline is proven.

### 11.6 Canonical Product shape (output of normaliser)

Must match the Sanity `Product` schema in Section 6.

```ts
interface NormalisedProduct {
  // Identity
  brandSlug: string;
  productSlug: string; // kebab-case, derived deterministically
  name: string; // e.g. "Cool Mint"
  fullName: string; // e.g. "ZYN Cool Mint 6mg Slim"

  // Classification — required
  nicotineSource: 'tobacco-derived' | 'synthetic' | 'unknown';
  classifierConfidence: number; // 0-1
  classifierReasoning: string; // why the classifier decided

  // Specs
  strengthMg: number;
  strengthCategory: 'mild' | 'medium' | 'strong' | 'extra-strong';
  format: 'slim' | 'regular' | 'super-slim' | 'mini' | 'unknown';
  flavourNotes: string[]; // raw, normalised to taxonomy at upload
  primaryFlavour: string;
  pouchesPerCan: number | null;
  weightPerPouchG: number | null;
  totalNicotinePerCanMg: number | null; // computed: strength × pouches

  // Sourcing
  sources: Array<{
    retailer: string;
    url: string;
    scrapedAt: string; // ISO timestamp
    rawPriceText: string; // for debugging
    priceNzd: number | null; // converted at scrape time
    priceOriginalCurrency: string;
    inStock: boolean;
  }>;
  primaryRetailer: string; // slug of preferred retailer

  // Images
  imageUrls: string[]; // remote URLs (downloaded in stage 3)
  primaryImageUrl: string;

  // Content
  description: string; // best available, will be edited in Sanity
  tasteProfile: string;
  releasedYear: number | null;

  // Pipeline metadata
  scrapeBatch: string; // timestamp of scrape run
  warnings: string[]; // anything weird the scraper noticed
}
```

### 11.7 nicotineSource classifier

The most important component of the script.

**Decision logic:**

1. **Brand-level default** (`brands.json` → `defaultNicotineSource`). If brand is in the canonical tobacco-derived list, default `tobacco-derived`.
2. **Page-level keyword scan** of the source HTML around the product. Tokens that flip to `synthetic`:
   - "synthetic nicotine", "TFN", "tobacco-free nicotine"
   - "non-tobacco-derived"
   - Brand mentions: "77 Synthetic", certain FRE variants
3. **Page-level keyword scan** that confirms `tobacco-derived`:
   - "tobacco-derived nicotine"
   - "from tobacco"
4. **Conflict**: brand default says tobacco-derived but page says synthetic → mark `unknown`, route to flagged file.
5. **Insufficient evidence**: brand has no default and no explicit page text → mark `unknown`.

**Output:** Every product has `classifierReasoning` set to a one-line explanation:

- `"brand-default: ZYN listed as tobacco-derived"`
- `"page-match: 'tobacco-derived nicotine' found in product description"`
- `"conflict: brand=tobacco-derived but page text contains 'synthetic nicotine'"`
- `"insufficient: no source language found, brand has no default"`

**Canonical brand defaults (seed list — extend as needed):**

```ts
const TOBACCO_DERIVED_BRANDS = new Set([
  'zyn',
  'velo',
  'on',
  'pablo',
  'killa',
  'white-fox',
  'skruf',
  'loop',
  'nordic-spirit',
  'siberia',
  'ace',
  'alp',
  'rogue',
  'volt',
]);

const MIXED_OR_SYNTHETIC_BRANDS = new Set([
  '77',
  'fre',
  // Any brand with synthetic SKUs must NOT have a brand default
]);
```

### 11.8 Image pipeline

**Download:**

- Each `imageUrls[]` entry is fetched (rate-limited, with the seed user-agent).
- Saved as `/scripts/seed/output/assets/{brand-slug}/{product-slug}-{index}.{ext}`.
- File extension derived from `Content-Type` header (jpeg, png, webp).
- SHA-256 hash recorded — duplicate files (same hash) deduped to one canonical path.

**Validation:**

- Rejected if: < 400×400px, > 5MB, not a still image, not JPEG/PNG/WebP/AVIF.
- Rejected images write to `/scripts/seed/output/flagged/images-{brand}.json` with the reason.

**No image processing:**

- Do not resize, recompress, or alter images. Sanity's asset pipeline handles transforms at delivery time.
- Do not attempt background removal or any aesthetic transform.

### 11.9 Review file format

After scrape + classify, write one review file per brand to `/scripts/seed/output/review/{brand-slug}.json`:

```json
{
  "brand": "zyn",
  "scrapeBatch": "2026-05-22T14:33:00Z",
  "stats": {
    "productsFound": 12,
    "classifiedTobaccoDerived": 12,
    "classifiedSynthetic": 0,
    "classifiedUnknown": 0,
    "withImages": 12,
    "withoutImages": 0
  },
  "products": [
    /* full NormalisedProduct objects */
  ],
  "flaggedForReview": [
    {
      "productSlug": "zyn-citrus-3mg",
      "reason": "pouches per can not detected — defaulting to null",
      "severity": "low"
    }
  ]
}
```

**Severity levels**: `low` (cosmetic / fixable in Sanity), `medium` (worth checking), `high` (must resolve before push — e.g., classifier returned `unknown`).

`high` flags block the push stage until resolved.

### 11.10 Push to Sanity

**Behaviour:**

- Connects with a write-scoped Sanity token (env var `SANITY_WRITE_TOKEN`, never committed).
- Creates or updates documents using deterministic `_id`s.
- Every product is created with `publishStatus: 'draft'` regardless of input.
- Brand documents are created/updated first, then products.
- Images uploaded via Sanity's image asset API; the upload returns an asset reference attached to the product's `images[]` and `primaryImage`.

**Idempotency:**

- Re-running `seed:push` against the same brand updates existing draft documents in place. It does not duplicate.
- If a product has been **published** in Sanity Studio since the last run, the push stage refuses to overwrite it and writes a notice to the log. Manual decision needed.

**Dry run:**

- `--dry-run` flag prints every operation that would happen, performs no writes, makes no network calls beyond Sanity authentication.

### 11.11 Logging

- Every run writes to `/scripts/seed/logs/seed-{timestamp}.log`.
- INFO for normal operations, WARN for flags, ERROR for failures.
- HTTP requests logged with: URL, status, response size, timing.
- Logs are gitignored.

### 11.12 Environment variables

```bash
SANITY_PROJECT_ID=
SANITY_DATASET=production
SANITY_WRITE_TOKEN=                       # never commit, never log
SANITY_API_VERSION=2024-01-01

SEED_USER_AGENT=nicotinepouches-seed/1.0 (+https://nicotinepouches.co.nz/contact)
SEED_REQUEST_DELAY_MS=2000
SEED_MAX_RETRIES=3

# Currency conversion (used by normalisers)
EXCHANGE_RATE_API_KEY=                    # e.g. exchangerate.host or open.er-api.com
EXCHANGE_RATE_BASE=NZD
```

Add to `.env.local.example` with empty values.

### 11.13 Failure handling

| Failure                            | Behaviour                                                                                                                      |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Retailer page returns 4xx/5xx      | Retry up to `SEED_MAX_RETRIES` with exponential backoff. Then skip that source, log WARN, continue.                            |
| Retailer page parse fails          | Save raw HTML to `/output/raw/{brand}-{retailer}-{slug}.html`, log ERROR, continue.                                            |
| Classifier returns `unknown`       | Product written to flagged file with severity `high`. Push blocked for this product.                                           |
| Image download fails               | Product still imports if at least one image succeeded. Otherwise product flagged `medium` and imported without `primaryImage`. |
| Sanity push fails for one document | Other documents continue. Failed doc logged with error detail. Re-run safe.                                                    |
| Network entirely unavailable       | Script exits cleanly with error code 2. Partial state on disk remains.                                                         |

### 11.14 Testing the pipeline before real runs

1. **Unit tests** for the classifier — feed it sample HTML strings, assert correct classifications.
2. **Unit tests** for normalisers — feed canned retailer JSON, assert canonical Product shape.
3. **Single-brand smoke test**: run end-to-end on ZYN only with `--dry-run` push. Inspect every output file. Only then run for real.

### 11.15 What this pipeline does not do

- Does not generate any original imagery.
- Does not write product descriptions from scratch — uses the best-available source description verbatim into Sanity as a starting draft. You edit in Sanity Studio before publish.
- Does not verify pricing freshness post-scrape. All prices are point-in-time. Sanity exposes a separate `lastChecked` field for manual refresh.
- Does not publish anything.

### 11.16 Suggested first run

```bash
# 1. Start small
pnpm seed --brand=zyn

# 2. Open review file, manually verify
$EDITOR scripts/seed/output/review/zyn.json

# 3. If happy, the script's next prompt pushes to Sanity as drafts
# 4. Open Sanity Studio, review the draft documents, publish what's ready

# 5. Repeat per brand
pnpm seed --brand=velo
pnpm seed --brand=on
# ...
```

Target for launch: 16 brands seeded, ~80-120 products as drafts in Sanity, you publish the ones you've verified.

---

## 12. Cornerstone Content (Phase 3)

These 10 articles ship with launch and are the SEO backbone. Each is 1,500-3,000 words, optimised for a primary keyword cluster.

1. **"Are Nicotine Pouches Legal in NZ?"** → primary keyword "nicotine pouches legal NZ", target FAQPage + Article schema
2. **"How to Import Nicotine Pouches to New Zealand"** → HowTo schema, step-by-step
3. **"ZYN in New Zealand — How to Buy Legally"** → brand-specific high-intent
4. **"VELO in NZ"**, **"Pablo in NZ"**, **"Killa in NZ"** (brand-NZ templates, replicable per brand)
5. **"Nicotine Pouch Strengths Explained"** → educational, ranks for many long-tail
6. **"Tobacco-Derived vs Synthetic Nicotine — Why It Matters in NZ"** → unique angle, ranks for the legal nuance
7. **"Best Nicotine Pouches for First-Time Users"** → high-volume commercial intent
8. **"Nicotine Pouches vs Vaping vs Cigarettes"** → comparison, captures switchers
9. **"How to Store Nicotine Pouches"** → utility content for repeat visitors
10. **"NZ Nicotine Pouch Law — What's Changing"** → news/regulation tracker, updated quarterly

### 12.1 Ongoing content (3/week sustained)

- 1 review (specific product)
- 1 guide (educational, evergreen)
- 1 news/comparison/listicle

---

## 13. Analytics & Tracking

### 13.1 Plausible

- Embed via official `next-plausible` package.
- Track outbound clicks on `/go/*`.
- Custom event: `Redirect` with props `{ product, retailer }`.

### 13.2 GA4 (consent-gated)

- Behind Klaro or similar CMP if the user wants. At launch, may skip CMP since we don't run ads — Plausible alone is sufficient and avoids consent complexity.

### 13.3 Google Search Console

- Verify via DNS TXT.
- Submit sitemaps.
- Monitor Core Web Vitals, coverage, performance reports weekly.

### 13.4 Bing Webmaster

- Mirror Search Console setup.

---

## 14. Performance Budgets

| Metric           | Target      | Hard limit |
| ---------------- | ----------- | ---------- |
| LCP              | 2.0s        | 2.5s       |
| INP              | 150ms       | 200ms      |
| CLS              | 0.05        | 0.10       |
| TBT              | 200ms       | 300ms      |
| JS bundle (main) | <120kb gzip | <180kb     |
| CSS bundle       | <30kb gzip  | <50kb      |
| Initial HTML     | <30kb gzip  | <60kb      |

If any page exceeds the hard limit, do not deploy. Run Lighthouse + WebPageTest before any release.

---

## 15. Compliance & Legal Pages

### 15.1 Required pages

- **Privacy Policy** — NZ Privacy Act 2020 + GDPR (we serve international visitors potentially). Cover cookies, analytics, click logging.
- **Terms of Use** — usage terms, disclaimer of liability, affiliate disclosure
- **Affiliate Disclosure** — explicit, FTC-style: "We earn commissions from links to overseas retailers. This does not affect what we list."
- **Cookie Policy** — what we set, why, how to opt out (Plausible is cookieless; only the age gate cookie and session ID for click tracking).

### 15.2 Per-page legal furniture

- Every product page: a short panel below the CTA stating "Not sold in NZ. We redirect to {retailer} where you can personally import. Tobacco-derived nicotine product, legal for personal import under NZ law. 18+ only. Order under NZD $1,000."
- Pre-redirect interstitial repeats the import confirmation.

### 15.3 Get a NZ lawyer to review

Before launch, have a NZ lawyer who knows the Smokefree Environments and Regulated Products Act review:

- The redirect/affiliate model overall
- The exact wording of the disclaimer, interstitial, and age gate
- The Privacy Policy
- The Terms

Budget approx NZ$1,500-3,000 for this. Cheap compared to a takedown notice.

---

## 16. Build Phases & Sequencing

### Phase 0 — Setup (Week 1)

- Register `nicotinepouch.co.nz` (defensive).
- DNS for both domains via Cloudflare.
- GitHub repo, branch protection, Vercel project, environment variables.
- Sanity project, Studio deployed at `/studio` (or separate subdomain).
- Neon Postgres provisioned.
- Drizzle migrations for `clicks`, `dailyAggregates`.
- Linting, formatting, TypeScript strict mode, Husky + lint-staged pre-commit.

**Pause and confirm with user before proceeding to Phase 1.**

### Phase 1 — Foundation (Weeks 2-3)

- Root layout, font loading, design tokens, Tailwind config.
- Header, footer, age gate, navigation.
- Routing scaffolds for all P0 templates.
- CMS schema (Brand, Product, Flavour, Retailer minimum) **deployed to Sanity**.
- SEO infrastructure: metadata helpers, schema.org components, sitemap generation, robots.txt.
- Analytics wired up.

**Pause and confirm with user before proceeding. Phase 1.5 and Phase 2 can run in parallel.**

### Phase 1.5 — Seed Pipeline (Weeks 3-4, runs parallel with Phase 2)

- Build the seed pipeline per Section 11.
- Write unit tests for classifier and normalisers.
- Smoke-test against ZYN with `--dry-run`.
- Run end-to-end against ZYN, hand user the review file.
- On user approval, push ZYN to Sanity as drafts.
- Repeat per brand. User reviews drafts in Sanity Studio and publishes manually.

### Phase 2 — Templates (Weeks 4-5)

- Home, Product detail, Brand index/detail, Category pages built and styled per design plan.
- Article/Guide template.
- 404, 500, search.

### Phase 3 — Content (Weeks 5-7)

- User + AI write and publish the 10 cornerstone articles.
- Verify all seeded products in Sanity have `nicotineSource = tobacco-derived` and complete metadata.
- Begin sustained content cadence (3/week per Section 12.1).

### Phase 4 — Affiliate layer (Week 6, parallel with Phase 3)

- `/go/[slug]` route handler.
- Pre-redirect interstitial.
- Click logging to Neon.
- Admin dashboard.

### Phase 5 — Pre-launch checklist (Week 7-8)

- Lighthouse passes on every template (>95 performance, 100 SEO, 100 accessibility, 100 best practices).
- All schemas validate in Rich Results Test.
- Sitemap valid.
- Search Console + Bing Webmaster verified, sitemaps submitted.
- Lawyer review complete.
- Privacy + Terms + Affiliate Disclosure live.
- Age gate tested on real devices.
- Redirect flow tested end-to-end with real affiliate URLs.
- Cloudflare WAF rules, rate limits on `/go/*` (block obvious bots, 100 req/min per IP).
- Backup strategy: Sanity snapshots weekly, Neon point-in-time recovery enabled.

### Phase 6 — Launch & ongoing (Week 8+)

- Soft launch.
- Submit URLs to Google + Bing.
- Begin link-building outreach (NZ reddit, forums, vaping community, smoking cessation orgs where appropriate).
- 3 articles/week sustained.
- Monthly: rank tracking, content audit, internal link refresh.
- Quarterly: refresh cornerstone articles, update "NZ Law" tracker article.

### Phase 7 — Commerce flip (when laws change)

- Stripe account, Shopify (headless) or Medusa setup.
- Cart abstraction (already scaffolded — see Section 17).
- Inventory + tax/GST.
- Checkout flow.
- Existing URL structure stays the same. Affiliate buttons replaced with "Add to cart". `/go/*` retained as fallback for products we don't stock.

---

## 17. Commerce-Flip-Ready Architecture

Build now so the flip is configuration, not rewrite:

- Abstract the "purchase action" component (`<ProductPurchaseAction product={...} />`). Today it renders the redirect button. Tomorrow it renders an Add-to-Cart button if `product.inStockNz === true`.
- CMS schema reserves `priceNzd`, `inStockNz`, `nzStockQuantity` fields (unused at launch, ready when needed).
- Auth scaffolding via NextAuth / Auth.js (deferred wiring but routes reserved at `/account`).
- Cart state via Zustand or Jotai, stored in localStorage + synced server-side when authed.
- Stripe + Shopify integration kept as a feature flag (`COMMERCE_ENABLED=false`).

---

## 18. Repository Structure

```
/app
  /(public)
    /page.tsx
    /brands/...
    /strengths/...
    /flavours/...
    /guides/...
    /reviews/...
    /news/...
    /compare/...
    /legal-status-nz/page.tsx
    /how-to-import/page.tsx
    /faq/page.tsx
    /about/page.tsx
    /privacy/page.tsx
    /terms/page.tsx
    /affiliate-disclosure/page.tsx
  /go/[slug]/route.ts                # redirect handler
  /api/click/route.ts                # alt click endpoint
  /api/revalidate/route.ts           # Sanity webhook
  /sitemap.xml/route.ts
  /sitemap-products.xml/route.ts
  /sitemap-articles.xml/route.ts
  /sitemap-pages.xml/route.ts
  /robots.txt/route.ts
  /studio/[[...index]]/page.tsx      # Sanity Studio embed
  /layout.tsx
  /globals.css
/components
  /ui/...                            # primitives
  /product/...
  /brand/...
  /article/...
  /seo/JsonLd.tsx
  /AgeGate.tsx
  /RedirectInterstitial.tsx
/lib
  /sanity/client.ts
  /sanity/queries.ts
  /sanity/schemas/*.ts
  /db/schema.ts                      # Drizzle
  /db/client.ts
  /seo/metadata.ts
  /seo/jsonld.ts
  /analytics.ts
/sanity-studio                       # if separate
/public
  /fonts/
  /icons/
/scripts
  /seed/                             # See Section 11 for full structure
    index.ts
    /sources/                        # snusdaddy.ts, northerner.ts, etc.
    /lib/                            # fetchers, normalisers, classifier, image-pipeline, sanity-uploader
    /input/                          # brands.json, retailer-urls.json
    /output/                         # raw, review, flagged, assets (gitignored)
    /logs/                           # (gitignored)
    /__tests__/
/tests
```

---

## 19. Definition of "Launch Ready"

A checklist; every item green before going live:

- [ ] All P0 templates implemented, styled, responsive (320px → 1920px)
- [ ] 16 brands published, 80+ products published (via seed pipeline + manual review in Sanity)
- [ ] All published products verified `nicotineSource = tobacco-derived`
- [ ] Seed pipeline classifier tests passing
- [ ] 10 cornerstone articles published
- [ ] All schemas validate
- [ ] Lighthouse: >95 perf, 100 SEO, 100 a11y on every template
- [ ] Core Web Vitals pass in field via Vercel RUM
- [ ] Age gate works on Safari/Chrome/Firefox/mobile Chrome/mobile Safari
- [ ] Bot bypass for age gate verified (test with curl + Googlebot UA)
- [ ] Redirect flow logs to DB correctly
- [ ] Interstitial copy reviewed by lawyer
- [ ] Privacy, Terms, Affiliate Disclosure live and lawyer-reviewed
- [ ] Search Console + Bing verified, sitemaps submitted
- [ ] Plausible tracking validated
- [ ] Cloudflare WAF on, rate limits on `/go/*`
- [ ] 301s from `nicotinepouch.co.nz` working
- [ ] Backup + monitoring (Sentry) configured
- [ ] Admin dashboard for clicks accessible
- [ ] Sanity webhook → revalidate routes wired
- [ ] 404 + 500 pages styled
- [ ] Email forwarding live (contact@, info@)

---

## 20. Notes for Claude Code

- **Do not invent features.** If something isn't in this plan and you think it's needed, propose it before building.
- **Pause at phase boundaries.** Don't run multiple phases unattended. Confirm with the user after each phase completes.
- **Strict TypeScript.** No `any`. No `@ts-ignore`. Use Zod for runtime validation of CMS data at fetch boundaries.
- **Server Components by default.** Reach for Client Components only when needed (interactivity, hooks).
- **No client-side JS for content that can be static.** Hydration is a tax — minimise it.
- **Accessibility is not optional.** Every interactive element keyboard-accessible. Every image has alt text from CMS. Colour contrast verified.
- **Commit small, often.** Conventional commits. PRs that touch >500 lines should be broken up.
- **Test the redirect flow with real overseas retailer URLs** — don't trust simulated ones; real URLs have weird redirect chains and tracking params.
- **The legal filter on synthetic nicotine is the single most important rule in this codebase.** Add it as a Sanity validation rule, a TypeScript type narrow at the data layer, AND an assertion at the render layer. Defence in depth. The seed pipeline classifier (Section 11.7) is the first line; Sanity validation is the second; runtime assertion is the third.
- **The seed pipeline (Section 11) is operational tooling, not production code.** Build it after Phase 1 CMS schemas are deployed. Each retailer scraper is its own module — they drift independently, keep them isolated. When in doubt about a retailer's structure, save the raw HTML and ask the user.
- **Ask the user before integrating any new third-party service** — even free ones add complexity.
