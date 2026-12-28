'use client';
import { useEffect, useState } from 'react';

declare global {
  interface Window {
    /** From the script in app/layout.tsx: loads the page anew with fresh files; false if it just did. */
    __heal?: () => boolean;
  }
}

/** Shown instead of a page that could not start. It first loads the page anew by itself, and speaks up
    only if that did not help. The styles are inline because the style files may be what is missing. */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    if (!window.__heal?.()) setStuck(true);
  }, []);
  return (
    <html lang="en" data-theme="light">
      <head>
        <title>Denys Turynskyi</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
          color: '#1a1a1a',
          font: '400 16px/24px Geist, system-ui, sans-serif',
        }}
      >
        {stuck && (
          <main style={{ display: 'block', maxWidth: 320, padding: 20, textAlign: 'center' }}>
            <h1 style={{ margin: '0 0 8px', font: '400 28px/36px "Libre Baskerville", Georgia, serif' }}>
              This page did not load
            </h1>
            <p style={{ margin: '0 0 20px', color: '#666666' }}>Please try again.</p>
            <button
              type="button"
              onClick={() => location.reload()}
              style={{
                height: 40,
                padding: '0 16px',
                border: 0,
                borderRadius: 12,
                background: '#1a1a1a',
                color: '#ffffff',
                font: 'inherit',
                cursor: 'pointer',
              }}
            >
              Reload
            </button>
            <p style={{ margin: '20px 0 0', color: '#666666', fontSize: 12, lineHeight: '16px', wordBreak: 'break-word' }}>
              {`${error?.name ?? 'Error'}: ${error?.message || error?.digest || 'unknown'}`.slice(0, 240)}
            </p>
          </main>
        )}
      </body>
    </html>
  );
}
