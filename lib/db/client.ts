import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

import * as schema from './schema';

// DATABASE_URL is a Neon connection string: postgres://user:pass@host/db?sslmode=require
// Set in Vercel environment variables and .env.local for local dev.
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error(
    'DATABASE_URL is not set. Add it to .env.local and Vercel environment variables.',
  );
}
const sql = neon(databaseUrl);

export const db = drizzle(sql, { schema });
