'use client';

import { useEffect, useRef, useState } from 'react';

export function HeaderEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    },
    [],
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }

    setCopied(true);
    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }
    resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      className="pill header-email-button"
      type="button"
      aria-label={copied ? 'Email copied' : 'Copy email address'}
      onClick={copyEmail}
    >
      <span className="header-email-button-size" aria-hidden="true">
        Say hi
      </span>
      <span className="header-email-button-label" aria-live="polite">
        {copied ? 'Copied!' : 'Say hi'}
      </span>
    </button>
  );
}
