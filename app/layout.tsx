import type { Metadata } from 'next';
import { Fraunces, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

// ─── Fonts ────────────────────────────────────────────────────────────────────
// Self-hosted via next/font/google (no external network requests at render time).
// Variable axes for Fraunces: opsz (optical size), SOFT (softness), WONK (off).

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT', 'WONK'],
});

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

// ─── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL('https://nicotinepouches.co.nz'),
  title: {
    default: 'Nicotine Pouches NZ | ZYN, VELO & More — Legally Imported',
    template: '%s | Nicotine Pouches NZ',
  },
  description:
    'Nicotine pouches in New Zealand. Curated, verified, legally importable tobacco-derived products with retailer links for personal import.',
  openGraph: {
    type: 'website',
    locale: 'en_NZ',
    siteName: 'nicotinepouches.co.nz',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ─── Root layout ──────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NZ" className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}>
      <body className="bg-cream font-body text-ink antialiased">
        {/* Skip-to-content for keyboard / screen-reader users */}
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
