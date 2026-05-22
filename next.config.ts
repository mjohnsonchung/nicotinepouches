import path from 'path';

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

export default nextConfig;
