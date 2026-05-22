import { pgTable, uuid, text, integer, timestamp, date, primaryKey } from 'drizzle-orm/pg-core';

// ─── clicks ───────────────────────────────────────────────────────────────────
// Raw click events from the /go/[slug] redirect handler.
// Retained for 90 days, then pruned via nightly Vercel Cron.
// IP is hashed before storage — never store raw IPs.

export const clicks = pgTable('clicks', {
  id: uuid('id').defaultRandom().primaryKey(),
  productSlug: text('product_slug').notNull(),
  productId: text('product_id').notNull(), // Sanity _id
  retailerSlug: text('retailer_slug').notNull(),
  retailerId: text('retailer_id').notNull(), // Sanity _id
  destinationUrl: text('destination_url').notNull(),
  referrer: text('referrer'),
  userAgent: text('user_agent'),
  ipHash: text('ip_hash'), // SHA-256 of IP — never store raw
  country: text('country'), // from CF-IPCountry header
  sessionId: text('session_id'), // first-party cookie
  utmSource: text('utm_source'),
  utmMedium: text('utm_medium'),
  utmCampaign: text('utm_campaign'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// ─── daily_aggregates ─────────────────────────────────────────────────────────
// Nightly rollup of clicks per product/retailer/day.
// Retained indefinitely. Used for the /admin/clicks dashboard.

export const dailyAggregates = pgTable(
  'daily_aggregates',
  {
    date: date('date').notNull(),
    productSlug: text('product_slug').notNull(),
    retailerSlug: text('retailer_slug').notNull(),
    clicks: integer('clicks').notNull().default(0),
    uniqueClicks: integer('unique_clicks').notNull().default(0),
  },
  (table) => [primaryKey({ columns: [table.date, table.productSlug, table.retailerSlug] })],
);

// ─── Type exports ─────────────────────────────────────────────────────────────
export type Click = typeof clicks.$inferSelect;
export type NewClick = typeof clicks.$inferInsert;
export type DailyAggregate = typeof dailyAggregates.$inferSelect;
