// Sanity Studio configuration.
// Schemas are added in Phase 1 once the project ID is confirmed.
// Run `pnpm sanity dev` to open Studio locally, or access at /studio in dev.

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';

export default defineConfig({
  name: 'nicotinepouches-studio',
  title: 'nicotinepouches.co.nz',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool(),
    // @sanity/vision (GROQ playground) added in Phase 1 once project ID is set
  ],
  // Schemas added in Phase 1 — lib/sanity/schemas/*.ts
  schema: {
    types: [],
  },
});
