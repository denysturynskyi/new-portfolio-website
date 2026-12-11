'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { HoverIcon } from './hover-icon';

/* "Say hi" opens a small contact popup (Figma: Portfolio - 2026, node 877:742).
   There is no backend: Send opens the visitor's mail app with the message filled in. */
export function HeaderEmailButton({ email }: { email: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // A click on the blurred backdrop (the dialog element itself) closes the popup.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClick = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener('click', onClick);
    return () => dialog.removeEventListener('click', onClick);
  }, []);

  function show() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function close() {
    dialogRef.current?.close();
  }

  function send(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement).value.trim();
    const name = field('name');
    const from = field('email');
    const message = field('message');
    const subject = `Hi from ${name}`;
    const body = `${message}\n\n${name}\n${from}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.reset();
    close();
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
        onClose={() => setOpen(false)}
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
          <button className="pill say-hi-send" type="submit">
            Send
          </button>
        </form>
      </dialog>
    </>
  );
}
