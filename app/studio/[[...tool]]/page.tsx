// Sanity Studio embedded at /studio.
// Must be a client component — Studio is a full React SPA.
// Schemas are wired in Phase 1 via sanity.config.ts.
// Access in dev: http://localhost:3000/studio
// Access in prod: https://nicotinepouches.co.nz/studio (protected by Sanity auth)

'use client';

import { NextStudio } from 'next-sanity/studio';

import config from '@/sanity.config';

export default function StudioPage() {
  return <NextStudio config={config} />;
}
