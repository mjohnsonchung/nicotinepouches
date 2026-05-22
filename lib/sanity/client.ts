import { createClient } from '@sanity/client';

// Environment variables set in .env.local (development) and Vercel (production).
// NEXT_PUBLIC_ prefix makes them available in the browser bundle — safe for these.
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2024-01-01';

if (!projectId) {
  throw new Error(
    'NEXT_PUBLIC_SANITY_PROJECT_ID is not set. ' +
      'Copy .env.local.example to .env.local and fill in your Sanity project ID.',
  );
}

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  // useCdn: true speeds up read queries in production by serving from Sanity's CDN.
  // useCdn: false is needed for preview mode / on-demand revalidation webhooks.
  useCdn: process.env.NODE_ENV === 'production',
});

// For use in server components and getStaticProps — no stale data in preview.
const readToken = process.env.SANITY_READ_TOKEN;
export const sanityPreviewClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  // exactOptionalPropertyTypes: omit token key entirely when undefined
  ...(readToken ? { token: readToken } : {}),
});
