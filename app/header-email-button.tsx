'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { HoverIcon } from './hover-icon';

/* Web3Forms public access key (safe to ship in client code); messages go to Denys's inbox. */
export const WEB3FORMS_KEY = '7d5bf069-9181-432f-86f8-18f3119aecea';

type Status = 'idle' | 'sending' | 'sent' | 'error';
const SEND_LABEL: Record<Status, string> = {
  idle: 'Send',
  sending: 'Sending...',
  sent: 'Send',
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
    // The success card (Figma 883:893) closes itself after a few seconds.
    closeTimer.current = window.setTimeout(close, 10000);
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
          if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
          setStatus((current) => (current === 'sending' ? current : 'idle'));
        }}
      >
        {status === 'sent' ? (
          <output className="say-hi-popup say-hi-success">
            <h2>All good, thanks!</h2>
            <p>
              Your message is on its way,
              <br />
              and I&apos;ll reply to your email soon.
            </p>
            <PeekingCat />
          </output>
        ) : null}
        <form className="say-hi-popup" onSubmit={send} hidden={status === 'sent'}>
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

/* Pixel cat peeking over a line (Figma 883:1025), animated like the homepage cat:
   it pops up once, then bobs and blinks. */
function PeekingCat() {
  return (
    <svg
      className="peek-cat"
      width="82"
      height="30"
      viewBox="0 0 82 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="peek-cat-clip">
          <rect x="22" y="1" width="38" height="26" />
        </clipPath>
      </defs>
      <g clipPath="url(#peek-cat-clip)">
        <g className="peek-cat-rise">
          <g className="peek-cat-bob">
            <path
              className="peek-cat-ink"
              d="M35.3703 1.12417C36.6125 1.03852 37.8671 1.07288 39.1129 1.08853L39.1186 8.27054L46.4879 8.26379L46.5024 4.74686L50.1525 4.70575C50.0831 3.8053 50.1501 2.0959 50.1576 1.13639C51.3863 1.11424 52.6705 1.13957 53.9036 1.14555L53.9059 12.0012C54.9927 11.9418 56.3671 11.9789 57.4748 11.9785C57.6317 16.7013 57.5086 23.0472 57.5071 27.8166L54.0365 27.8204L54.0314 30.52C55.2784 30.4712 56.335 30.4685 57.5836 30.4976L57.5883 34.2255L61.2555 34.2017L61.2523 38.0242L65.0914 37.9793L65.0658 49.1084C66.3021 49.1112 67.5385 49.1073 68.7748 49.0963L68.7492 52.7016L65.0901 52.6841L65.0706 56.504C56.5639 56.6478 47.6734 56.5172 39.1368 56.5158C39.1032 55.2528 39.0866 53.9892 39.0872 52.7257L35.4296 52.7308L35.4358 56.4987C34.1982 56.5259 32.9604 56.5323 31.7226 56.5185C31.609 48.0055 31.7058 39.1718 31.727 30.6472L28.0599 30.6358L28.0678 26.9668L24.474 26.9683C24.374 22.1467 24.4465 16.9279 24.4751 12.0922L27.9738 12.0644L27.9659 8.38546L31.6565 8.39373L31.6497 4.74406C32.8951 4.73986 34.1406 4.74457 35.3858 4.75806C35.3125 3.79728 35.3682 2.13637 35.3703 1.12417Z"
            />
            <g className="peek-cat-eyes">
              <path
                className="peek-cat-paper"
                d="M29.0275 16.2344C31.0113 16.3163 33.4777 16.2508 35.5 16.2544C35.502 18.2066 35.5814 20.8377 35.4634 22.7514C34.4298 22.7629 33.3661 22.7461 32.3296 22.7428L32.335 19.5439C31.2314 19.5074 30.1267 19.5343 29.0226 19.5515C28.9999 18.465 29.0226 17.3252 29.0275 16.2344Z"
              />
              <path
                className="peek-cat-paper"
                d="M39.0555 16.2676L45.535 16.2785L45.5091 22.6425C45.1464 22.8297 42.9213 22.7572 42.3584 22.7559L42.3671 19.5227C41.3252 19.5652 40.1001 19.5388 39.0439 19.5429L39.0555 16.2676Z"
              />
            </g>
          </g>
        </g>
      </g>
      <rect className="peek-cat-ink" y="26" width="82" height="3" />
      <path
        className="peek-cat-ink"
        d="M4.59961 26.9V23.2H8.29961V19.5H15.6996V23.2H19.3996V26.9H4.59961Z"
      />
      <path
        className="peek-cat-ink"
        d="M62.5996 26.9V23.2H66.2996V19.5H73.6996V23.2H77.3996V26.9H62.5996Z"
      />
    </svg>
  );
}
