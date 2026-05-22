'use client';

import { useEffect, useState } from 'react';

export default function SentryExamplePage() {
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (isError) {
      throw new Error('Sentry example client error');
    }
  }, [isError]);

  return (
    <main
      style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: '600px', margin: '0 auto' }}
    >
      <h1>Sentry Example</h1>
      <p>Use these buttons to trigger test errors and verify Sentry is capturing them.</p>

      <section style={{ marginTop: '2rem' }}>
        <h2>Client-side error</h2>
        <p>Throws an unhandled error in the browser, captured by the client SDK.</p>
        <button
          onClick={() => setIsError(true)}
          style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
        >
          Throw client error
        </button>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Server-side error (API route)</h2>
        <p>
          Calls <code>/api/sentry-example-api</code>, which throws on the server.
        </p>
        <button
          onClick={async () => {
            const res = await fetch('/api/sentry-example-api');
            const data = (await res.json()) as { message?: string };
            alert(data.message ?? 'Error sent — check your Sentry dashboard.');
          }}
          style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
        >
          Throw server error
        </button>
      </section>

      <p style={{ marginTop: '3rem', color: '#888', fontSize: '0.85rem' }}>
        This page is for onboarding verification only. Delete it (or add it to robots.txt) before
        launch.
      </p>
    </main>
  );
}
