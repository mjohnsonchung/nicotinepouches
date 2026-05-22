import path from 'path';

import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
  // Prevents Next.js from mis-detecting the workspace root when other lockfiles
  // exist in parent directories (e.g. C:\Users\Matthew\package-lock.json).
  outputFileTracingRoot: path.join(__dirname),
  // Strict mode for React — catches double-invocation bugs in dev
  reactStrictMode: true,
};

export default withSentryConfig(nextConfig, {
  org: 'anidealab',
  project: 'javascript-nextjs',

  // Reads SENTRY_AUTH_TOKEN from env — required for source map uploads
  ...(process.env.SENTRY_AUTH_TOKEN ? { authToken: process.env.SENTRY_AUTH_TOKEN } : {}),

  // Suppress Sentry build output unless running in CI
  silent: !process.env.CI,

  // Upload more source maps for better stack traces
  widenClientFileUpload: true,

  // Route Sentry requests through /monitoring to avoid ad-blockers
  tunnelRoute: '/monitoring',

  webpack: {
    // Remove Sentry logger statements from production bundle
    treeshake: { removeDebugLogging: true },
    // Automatically instrument Vercel Cron Monitors
    automaticVercelMonitors: true,
  },
});
