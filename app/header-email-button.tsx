'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { HoverIcon } from './hover-icon';

/* Web3Forms public access key (safe to ship in client code); messages go to Denys's inbox. */
const WEB3FORMS_KEY = '7d5bf069-9181-432f-86f8-18f3119aecea';

type Status = 'idle' | 'sending' | 'sent' | 'error';
const SEND_LABEL: Record<Status, string> = {
  idle: 'Send',
  sending: 'Sending...',
  sent: 'Sent!',
  error: 'Try again',
};

/* "Say hi" opens a small contact popup (Figma: Portfolio - 2026, node 877:742).
   Send posts the message through Web3Forms; it arrives in Denys's email. */
export function HeaderEmailButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  // A click on the blurred backdrop (the dialog element itself) closes the popup.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClick = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener('click', onClick);
    return () => {
      dialog.removeEventListener('click', onClick);
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    };
  }, []);

  function show() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function close() {
    dialogRef.current?.close();
  }

  async function send(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const field = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement).value.trim();
    const name = field('name');

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Say hi from ${name} (portfolio)`,
          from_name: 'Portfolio website',
          name,
          email: field('email'),
          message: field('message'),
          botcheck: (form.elements.namedItem('botcheck') as HTMLInputElement).checked,
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error('Web3Forms rejected the message');
    } catch {
      setStatus('error');
      return;
    }

    setStatus('sent');
    form.reset();
    closeTimer.current = window.setTimeout(() => {
      close();
      setStatus('idle');
    }, 1500);
  }

  return (
    <>
      <button
        className="pill header-email-button"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={show}
      >
        Say hi
      </button>
      <dialog
        ref={dialogRef}
        className="say-hi-dialog"
        aria-labelledby="say-hi-title"
        onClose={() => {
          setOpen(false);
          if (status !== 'sending') setStatus('idle');
        }}
      >
        <form className="say-hi-popup" onSubmit={send}>
          <h2 id="say-hi-title">Say hi</h2>
          <button
            className="say-hi-close"
            type="button"
            aria-label="Close"
            onClick={close}
          >
            <HoverIcon name="chevrons-down-up" trigger=".say-hi-close" className="say-hi-close-icon" />
          </button>
          <div className="say-hi-inputs">
            <input
              className="say-hi-input"
              name="name"
              type="text"
              placeholder="Your name"
              aria-label="Your name"
              autoComplete="name"
              required
            />
            <input
              className="say-hi-input"
              name="email"
              type="email"
              placeholder="Email"
              aria-label="Email"
              autoComplete="email"
              required
            />
            <textarea
              className="say-hi-input say-hi-message"
              name="message"
              placeholder="Message..."
              aria-label="Message"
              rows={3}
              required
            />
          </div>
          {/* Honeypot for bots; Web3Forms drops submissions where it is checked. */}
          <input
            className="say-hi-botcheck"
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <button
            className="pill say-hi-send"
            type="submit"
            disabled={status === 'sending'}
            aria-live="polite"
          >
            {SEND_LABEL[status]}
          </button>
          {status === 'error' ? (
            <p className="say-hi-error" role="alert">
              Something went wrong. Please try again in a moment.
            </p>
          ) : null}
        </form>
      </dialog>
    </>
  );
}
