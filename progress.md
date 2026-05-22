# nicotinepouches.co.nz — Build Progress

Tracks completed work, current state, and what's next. Updated at the end of each phase.

---

## Phase 0 — Setup ✓ Complete

**Date:** 22 May 2026
**Commit:** `5144ecd` — `feat: Phase 0 scaffold — Next.js 15 + Tailwind v4 + toolchain`

### What was built

#### Project scaffold

- **Next.js 15.5.18** App Router, React 19, TypeScript 5.9 strict mode
- `tsconfig.json` — strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitReturns`, path alias `@/*`
- `next.config.ts` — Sanity CDN image domain, `reactStrictMode: true`, `outputFileTracingRoot` set to suppress workspace-root false-positive warning

#### Styling

- **Tailwind v4** CSS-first setup — no `tailwind.config.ts` (uses `@theme` only)
- `postcss.config.mjs` — `@tailwindcss/postcss` only; no autoprefixer (included in v4)
- `app/globals.css` — import order: `tailwindcss` → `design-handoff/tokens.css` → `design-handoff/theme.css`; font variable override block to connect `next/font` CSS vars to token names; base layer with focus-ring, skip-link, heading defaults
- Design tokens live in `design-handoff/tokens.css` (colours, type scale, spacing, layout, motion, borders) — not copied, imported directly as source of truth
- Tailwind `@theme` mappings live in `design-handoff/theme.css` (colours, fonts, type scale, spacing, breakpoints, motion, radii) — includes `.eyebrow`, `.fr`, `.fr-ital`, `.mono`, `.btn-primary`, `.btn-secondary`, `.btn-ghost` component classes

#### Fonts

- **Fraunces** — variable font, axes `opsz` / `SOFT` / `WONK`, loaded via `next/font/google`, CSS var `--font-fraunces`
- **Geist** — variable font, CSS var `--font-geist`
- **Geist Mono** — variable font, CSS var `--font-geist-mono`
- All three applied to `<html>` in root layout; token overrides in `globals.css` connect them to `--font-display` / `--font-body` / `--font-mono`

#### Root layout & smoke-test page

- `app/layout.tsx` — sets `lang="en-NZ"`, applies font vars, `bg-cream text-ink font-body`, skip-to-content link, base `<Metadata>` with title template and OG defaults
- `app/page.tsx` — minimal smoke-test page (Phase 0 only; replaced in Phase 2): confirms cream background, `.eyebrow`, `.fr`, token utility classes all resolve

#### Database layer

- `lib/db/schema.ts` — Drizzle schema:
  - `clicks` table: uuid PK, productSlug, productId, retailerSlug, retailerId, destinationUrl, referrer, userAgent, **ipHash** (SHA-256; never raw IP), country, sessionId, utmSource/Medium/Campaign, createdAt
  - `daily_aggregates` table: composite PK (date + productSlug + retailerSlug), clicks, uniqueClicks
  - Exported `Click`, `NewClick`, `DailyAggregate` TypeScript types
- `lib/db/client.ts` — Neon serverless + Drizzle ORM; validates `DATABASE_URL` at startup
- `drizzle.config.ts` — schema path, migrations output `lib/db/migrations/`, verbose + strict mode; validates `DATABASE_URL`

#### Sanity

- `lib/sanity/client.ts` — `sanityClient` (CDN in prod) + `sanityPreviewClient` (no CDN, read token); validates `NEXT_PUBLIC_SANITY_PROJECT_ID`; uses conditional spread for optional token to satisfy `exactOptionalPropertyTypes`
- `sanity.config.ts` — Studio config placeholder; `structureTool` only; schemas array empty (populated Phase 1)
- `app/studio/[[...tool]]/page.tsx` — Studio embedded at `/studio`; marked `'use client'` (Studio is a SPA, cannot SSR)

#### Tooling

- `eslint.config.mjs` — ESLint 9 flat config; extends `next/core-web-vitals` + `next/typescript`; `no-explicit-any: error`, `no-unused-vars: error`, `consistent-type-imports: error`, `no-non-null-assertion: warn`, `import/order: error`; seed scripts have relaxed rules
- `.prettierrc.json` — single quotes, trailing commas, 100 char width, LF, `prettier-plugin-tailwindcss`
- `.lintstagedrc.json` — ESLint + Prettier on `*.{ts,tsx}`; Prettier only on JS, CSS, JSON/MD/YAML
- `.husky/pre-commit` — runs `pnpm lint-staged`; pre-commit hook passes cleanly
- `pnpm-workspace.yaml` — `allowBuilds` for esbuild, sharp, unrs-resolver (required for pnpm 11)
- `.gitattributes` — normalise all text files to LF; binary exemptions for images and fonts
- `.gitignore` — `node_modules`, `.next`, `.env*`, `scripts/seed/output/`, `scripts/seed/logs/`, `.vercel`, OS/editor noise

#### Environment

- `.env.local.example` — all required vars documented with comments:
  - `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`
  - `SANITY_WRITE_TOKEN` (seed pipeline only), `SANITY_WEBHOOK_SECRET`, `SANITY_READ_TOKEN`
  - `DATABASE_URL` (Neon connection string)
  - `SEED_USER_AGENT`, `SEED_REQUEST_DELAY_MS`, `SEED_MAX_RETRIES`
  - `EXCHANGE_RATE_API_KEY`, `EXCHANGE_RATE_BASE`
  - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`
  - `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`
  - `COMMERCE_ENABLED=false` (Phase 7 flag)

#### Seed pipeline inputs

- `scripts/seed/input/brands.json` — all 16 launch brands pre-populated with manufacturer, country, parent company, `defaultNicotineSource`; 77 and FRE correctly have `null` default (mixed SKUs)
- `scripts/seed/input/retailer-urls.json` — ZYN × 2 retailers seeded for first smoke-test run; VELO, On!, Pablo, Killa, White Fox stubs added

#### Folder structure created (Section 18)

```
app/(public)/brands|strengths|flavours|guides|reviews|news|compare/
app/go/[slug]/
app/api/click|revalidate/
app/studio/[[...tool]]/
app/sitemap.xml|sitemap-products.xml|sitemap-articles.xml|sitemap-pages.xml/
components/ui|site|portable-text|seo/
lib/sanity/schemas/
lib/db/migrations/
lib/seo/
scripts/seed/sources|lib|__tests__/
public/icons/
```

#### Verification

| Check                              | Result      |
| ---------------------------------- | ----------- |
| `pnpm type-check` (`tsc --noEmit`) | ✓ Clean     |
| `pnpm build` (`next build`)        | ✓ Clean     |
| Pre-commit hook (lint-staged)      | ✓ Passes    |
| Initial git commit                 | ✓ `5144ecd` |

---

## Post-Phase 0 additions (22 May 2026)

Work completed after Phase 0 commit while provisioning infrastructure.

### Credentials & infrastructure provisioned

- Sanity project `iux2cfuv` created · credentials in `.env.local`
- Neon Postgres provisioned (ap-southeast-2) · pooled + unpooled URLs in `.env.local`
- GitHub remote added: `mjohnsonchung/nicotinepouches`

### Sentry error monitoring

**Commits:** `a223f7e`, `a201819`, `3e1666f`

- `@sentry/nextjs@^10` installed
- `instrumentation.ts` — server + edge `Sentry.init()` via Next.js `register()` hook (v10 pattern)
- `instrumentation-client.ts` — client `Sentry.init()` with Session Replay + `onRouterTransitionStart` export for navigation tracing
- `app/global-error.tsx` — top-level error boundary that captures via `Sentry.captureException`
- `next.config.ts` — wrapped with `withSentryConfig` (org: `anidealab`, project: `javascript-nextjs`, tunnel: `/monitoring`, source map upload wired to `SENTRY_AUTH_TOKEN`)
- `app/sentry-example-page/page.tsx` + `app/api/sentry-example-api/route.ts` — test pages for onboarding verification (delete before launch)
- `.gitignore` — `.env.sentry-build-plugin` and wizard error logs ignored

**Still needed (user action):**

| Item                     | Where                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SENTRY_DSN` | sentry.io → Settings → Projects → javascript-nextjs → Client Keys                    |
| `SENTRY_AUTH_TOKEN`      | sentry.io → Settings → Auth Tokens → Create (scopes: `project:releases`, `org:read`) |

Add both to `.env.local` and to Vercel environment variables.

---

## Phase 0 — Outstanding (user actions required)

These cannot be done by Claude Code — they require your accounts and credentials.

| Task                            | Status     | Notes                                                                                                                                                                                                                              |
| ------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Register `nicotinepouch.co.nz`  | ⏳ Pending | Defensive redirect domain. Set up 301 to `nicotinepouches.co.nz` via Cloudflare page rule once registered.                                                                                                                         |
| Cloudflare DNS for both domains | ⏳ Pending | A record → Vercel IP; CNAME www; SPF/DMARC TXT; see Section 3.2 of dev plan                                                                                                                                                        |
| GitHub repo                     | ✅ Done    | Repo: `mjohnsonchung/nicotinepouches`                                                                                                                                                                                              |
| GitHub branch protection        | ⏳ Pending | Protect `master`: require PR, require status checks (build + type-check), no force push                                                                                                                                            |
| Sanity project                  | ✅ Done    | Project ID: `iux2cfuv` · Dataset: `production` · Credentials in `.env.local`                                                                                                                                                       |
| Neon Postgres                   | ✅ Done    | Project provisioned (ap-southeast-2) · Pooled + unpooled connections in `.env.local`                                                                                                                                               |
| Vercel project                  | ⏳ Pending | Connect GitHub repo. Add env vars from `.env.local.example`. Set production branch = `master`.                                                                                                                                     |
| Vercel env vars                 | ⏳ Pending | Add at minimum: `NEXT_PUBLIC_SANITY_PROJECT_ID=iux2cfuv`, `NEXT_PUBLIC_SANITY_DATASET=production`, `DATABASE_URL` (pooled), `SANITY_WEBHOOK_SECRET`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN` |
| Run Drizzle migrations          | ⏳ Pending | Neon is provisioned — ready to run. Use unpooled URL: `DATABASE_URL=$DATABASE_URL_UNPOOLED pnpm db:push`                                                                                                                           |

---

## Phase 1 — Foundation (ready to start)

**Waiting for:** user confirmation to begin. Sanity and Neon are provisioned. Vercel project + branch protection still to set up but not blockers for local Phase 1 work.

Scope:

- Root layout complete with `<HeadStrip>` (R18 strip), `<Header>`, `<Footer>`, `<AgeGate>` wired into layout
- All routing scaffolds — placeholder `page.tsx` files for every P0 route (brands, strengths, flavours, guides, reviews, news, compare, legal-status-nz, how-to-import, faq, about, privacy, terms, affiliate-disclosure, go/[slug])
- Full Sanity CMS schemas deployed: `product`, `brand`, `flavour`, `retailer`, `article`, `author`, `strengthLevel`, `glossaryTerm`, `page`, `siteSettings`
- Sanity validation rules: block publish if `nicotineSource !== 'tobacco-derived'`; block publish without required fields
- SEO infrastructure: `generateMetadata()` helper, `JsonLd` component (Organization + WebSite schema), sitemap routes, robots.txt route
- Analytics: Plausible wired up

**After Phase 1 confirmation:** Phase 1.5 (seed pipeline) and Phase 2 (page templates) run in parallel.

---

## Phase 1.5 — Seed Pipeline (parallel with Phase 2)

Full seed pipeline per Section 11 of dev plan. See `scripts/seed/` structure.

---

## Phase 2 — Templates (parallel with Phase 1.5)

10 page templates per Section 9.1. 13 components per `design-handoff/component-specs.md`.

---

## Phase 3 — Content

10 cornerstone articles. Product verification in Sanity. Content cadence.

---

## Phase 4 — Affiliate Layer

`/go/[slug]` route handler, click logging, pre-redirect interstitial, admin dashboard.

---

## Phase 5 — Pre-launch Checklist

Lighthouse, schema validation, lawyer review, Cloudflare WAF, monitoring.

---

## Phase 6 — Launch

Soft launch, Search Console submission, link-building, sustained content.

---

## Phase 7 — Commerce Flip (when NZ law changes)

Stripe + headless commerce. Existing URLs unchanged. Affiliate buttons → Add to Cart.
