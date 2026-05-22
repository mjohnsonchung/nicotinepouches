// Phase 0 smoke-test page.
// Confirms: cream background renders, Geist body font loads, design tokens resolve.
// Replace entirely in Phase 1 with the real homepage.

export default function Page() {
  return (
    <main id="main-content" className="flex min-h-screen items-center justify-center bg-cream">
      <div className="space-y-4 text-center">
        <p className="eyebrow">Phase 0 — scaffold</p>
        <h1 className="fr text-display-m text-ink">nicotinepouches.co.nz</h1>
        <p className="mx-auto max-w-prose text-body text-stone-500">
          Design tokens loaded. Cream background confirmed. Geist body active.
        </p>
      </div>
    </main>
  );
}
