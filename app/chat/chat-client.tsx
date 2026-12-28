'use client';

import { useEffect, useRef, useState, type FormEvent, type RefObject, type SyntheticEvent } from 'react';
import { HoverIcon } from '../hover-icon';
import { WEB3FORMS_KEY } from '../header-email-button';
import { chat } from '../v5-content';

/* Chat page (Figma 945:19157 empty, 952:19774 dialog, 952:20201 popup).
   Questions go to /api/chat, which answers only from the case files. */

type Msg = { id: number; q: string; a?: string; source?: string; unknown?: boolean; pending?: boolean };

const STORE = 'v5-chat';
const DAY = 24 * 60 * 60 * 1000;

function loadLeft(): number {
  try {
    const raw = localStorage.getItem(`${STORE}-left`);
    if (!raw) return chat.limit;
    const { left, at } = JSON.parse(raw) as { left: number; at: number };
    return Date.now() - at > DAY ? chat.limit : left;
  } catch {
    return chat.limit;
  }
}

function saveLeft(left: number) {
  try {
    const raw = localStorage.getItem(`${STORE}-left`);
    const at = raw ? (JSON.parse(raw) as { at: number }).at : Date.now();
    localStorage.setItem(`${STORE}-left`, JSON.stringify({ left, at: Date.now() - at > DAY ? Date.now() : at }));
  } catch {
    /* private mode */
  }
}

/* Phones: the on-screen keyboard covers the page instead of making it shorter, so the browser pushes
   the whole page up to show the field, and again while typing. Here the chat takes exactly the space
   above the keyboard (styles: .v5-chat[data-keyboard]), so nothing has to be pushed. */
const KEYBOARD_MIN = 150; // px; less than this is only the browser's own bars

function useKeyboardFit(input: RefObject<HTMLTextAreaElement | null>) {
  useEffect(() => {
    const vv = window.visualViewport;
    const page = input.current?.closest<HTMLElement>('.v5-chat');
    if (!vv || !page) return;
    let settle = 0;
    const fit = () => {
      const covered = document.documentElement.clientHeight - vv.height;
      // Not while zoomed in, and not for the fields of the popup over the page.
      const on = vv.scale < 1.01 && covered > KEYBOARD_MIN && !document.querySelector('dialog[open]');
      page.toggleAttribute('data-keyboard', on);
      page.style.height = on ? `${vv.height}px` : '';
      // How far the browser has already pushed the page.
      page.style.transform = on && vv.pageTop > 0 ? `translateY(${vv.pageTop}px)` : '';
      window.clearTimeout(settle);
      if (on && vv.pageTop > 0) settle = window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 80);
    };
    vv.addEventListener('resize', fit);
    vv.addEventListener('scroll', fit);
    return () => {
      window.clearTimeout(settle);
      vv.removeEventListener('resize', fit);
      vv.removeEventListener('scroll', fit);
    };
  }, [input]);
}

/* A dialog scrolled to its end stays there when the keyboard opens and the list gets shorter. */
function useStayAtEnd(list: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let height = el.clientHeight;
    const watch = new ResizeObserver(() => {
      const wasAtEnd = el.scrollHeight - height - el.scrollTop <= 2;
      height = el.clientHeight;
      if (wasAtEnd) el.scrollTop = el.scrollHeight;
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, [list]);
}

export function ChatClient() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [left, setLeft] = useState(chat.limit);
  const [text, setText] = useState('');
  const [writeOpen, setWriteOpen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const busy = msgs.some((m) => m.pending);
  useKeyboardFit(input);
  useStayAtEnd(list);

  // Keep the dialog of this visit when the visitor comes back from another page.
  useEffect(() => {
    setLeft(loadLeft());
    try {
      const saved = sessionStorage.getItem(STORE);
      if (saved) setMsgs((JSON.parse(saved) as Msg[]).filter((m) => !m.pending));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(msgs.filter((m) => !m.pending)));
    } catch {
      /* ignore */
    }
    const el = list.current;
    const last = el?.lastElementChild as HTMLElement | null | undefined;
    // To the end, but a turn taller than the list starts from its question (32px: the faded edge).
    if (el && last) {
      const start = last.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 32;
      el.scrollTo({ top: start, behavior: msgs.length > 1 ? 'smooth' : 'auto' });
    }
  }, [msgs]);

  /* The field grows with the text. Measuring makes it one line for a moment, which also moves the
     list above, so the list is put back where it was. */
  function grow(field: HTMLTextAreaElement) {
    const el = list.current;
    const top = el?.scrollTop ?? 0;
    const atEnd = !!el && el.scrollHeight - el.clientHeight - top <= 2;
    field.style.height = 'auto';
    field.style.height = `${Math.min(field.scrollHeight, 96)}px`;
    if (el) el.scrollTop = atEnd ? el.scrollHeight : top;
  }

  async function ask(question: string) {
    const q = question.trim().slice(0, 300);
    if (!q || busy || left <= 0) return;
    const id = Date.now();
    const history = msgs.filter((m) => m.a && !m.unknown).map((m) => ({ q: m.q, a: m.a }));
    setMsgs((all) => [...all, { id, q, pending: true }]);
    setText('');
    if (input.current) input.current.style.height = '';
    let next = left - 1;
    let reply: Partial<Msg> = { unknown: true };
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, history }),
      });
      if (res.status === 429) next = 0;
      else if (res.ok) {
        const data = (await res.json()) as { answer: string; source: string; unknown: boolean; left?: number };
        reply = data.unknown ? { unknown: true } : { a: data.answer, source: data.source, unknown: false };
        if (typeof data.left === 'number') next = Math.min(next, data.left);
      }
    } catch {
      /* network error: the fallback answer below */
    }
    setLeft(next);
    saveLeft(next);
    setMsgs((all) => all.map((m) => (m.id === id ? { ...m, ...reply, pending: false } : m)));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    void ask(text);
  }

  const out = left <= 0;

  return (
    <>
      <div className="v5-chat-body">
        <div className="v5-chat-list" ref={list} aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} className="v5-chat-turn">
              <p className="v5-chat-q">{m.q}</p>
              {m.pending ? (
                <ChatLoader />
              ) : (
                <div className="v5-chat-a">
                  {m.unknown ? (
                    <p>
                      I don’t know that yet. Please{' '}
                      <button type="button" className="v5-chat-write" onClick={() => setWriteOpen(true)}>
                        Write to Denys
                      </button>
                      , he will answer himself.
                    </p>
                  ) : (
                    <p>{m.a}</p>
                  )}
                  <p className="v5-chat-source">Source: {m.unknown ? 'everywhere' : m.source}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        {msgs.length === 0 ? (
          <ul className="v5-chat-tips" aria-label="Question ideas">
            {chat.tips.map((t) => (
              <li key={t}>
                <button type="button" className="v5-chat-tip" onClick={() => void ask(t)}>
                  {t}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {/* Composer states (Figma 950:19617): Default, Hover, Activated (typing), Activated long prompt. */}
      <form
        className="v5-chat-composer"
        onSubmit={submit}
        data-active={text.length > 0 && !out}
      >
        <label className="v5-visually-hidden" htmlFor="v5-chat-input">
          Your question
        </label>
        <textarea
          id="v5-chat-input"
          ref={input}
          rows={1}
          value={text}
          onChange={(e) => {
            setText(e.target.value.replace(/\n/g, ' '));
            grow(e.target);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              void ask(text);
            }
          }}
          maxLength={300}
          autoComplete="off"
          disabled={out}
          placeholder={out ? 'That was the last question. Write to Denys instead' : 'Type a question...'}
        />
        {out ? (
          <button type="button" className="v5-chat-write" onClick={() => setWriteOpen(true)}>
            Write to Denys
          </button>
        ) : text.length > 0 ? (
          <button type="submit" className="v5-chat-send" aria-label="Send" disabled={!text.trim() || busy}>
            <HoverIcon name="arrow-up" trigger=".v5-chat-send" className="v5-icon" />
          </button>
        ) : (
          <span className="v5-chat-dot" aria-hidden="true" />
        )}
      </form>
      <WriteDialog open={writeOpen} onClose={() => setWriteOpen(false)} />
    </>
  );
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

/* "Write your message" popup. Sends through Web3Forms to Denys's email, like the old Say hi form. */
function WriteDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setStatus('idle');
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener('click', onClick);
    return () => d.removeEventListener('click', onClick);
  }, []);

  async function send(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const field = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement).value.trim();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio chat: message from ${field('name')}`,
          from_name: 'Portfolio chat',
          name: field('name'),
          email: field('email'),
          message: field('message'),
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (!data.success) throw new Error('not sent');
      setStatus('sent');
      form.reset();
      window.setTimeout(() => ref.current?.close(), 1600);
    } catch {
      setStatus('error');
    }
  }

  return (
    <dialog ref={ref} className="v5-write" aria-labelledby="v5-write-title" onClose={onClose}>
      <form className="v5-write-card" onSubmit={send}>
        <button type="button" className="v5-close v5-write-close" aria-label="Close" onClick={() => ref.current?.close()}>
          <HoverIcon name="chevrons-down-up" trigger=".v5-write-close" className="v5-icon" />
        </button>
        <div className="v5-write-head">
          <h2 id="v5-write-title">{status === 'sent' ? 'Thank you, sent' : 'Write your message'}</h2>
          <p>{status === 'sent' ? 'Denys will answer by email.' : 'One more option to get in touch with me.'}</p>
        </div>
        <div className="v5-write-fields">
          <input name="name" required maxLength={80} placeholder="Your name" aria-label="Your name" autoComplete="name" />
          <input name="email" type="email" required maxLength={120} placeholder="Email" aria-label="Email" autoComplete="email" />
          <textarea name="message" required maxLength={2000} placeholder="Message..." aria-label="Message" rows={3} />
        </div>
        <button type="submit" className="v5-write-send" disabled={status === 'sending'}>
          <span>{status === 'sending' ? 'Sending...' : status === 'error' ? 'Try again' : 'Send'}</span>
          <HoverIcon name="forward" trigger=".v5-write-send" className="v5-icon" />
        </button>
      </form>
    </dialog>
  );
}

/* Robot (4 s loops). Hover shrinks it a little; a click swaps it for the next robot
   (festive cocoa by default, then tea, then Chemex pour-over) with a soft zoom and blur. */
const ROBOTS = ['/assets/v5/robot-cocoa.mp4', '/assets/v5/robot-tea.mp4', '/assets/v5/robot-chemex.mp4'];

export function ChatRobot() {
  const [shown, setShown] = useState(0);
  return (
    <div className="v5-robot" aria-hidden="true" onClick={() => setShown((n) => (n + 1) % ROBOTS.length)}>
      {ROBOTS.map((src, i) => (
        <video key={src} src={src} data-on={i === shown} autoPlay muted loop playsInline preload="auto" />
      ))}
    </div>
  );
}

/* Waiting for an answer (after beautifului.dev "Loading State", Drive variant): a 3x3 pixel
   grid with a chevron wavefront driving right, a shimmering label and a live elapsed timer.
   The 650ms cycle is shorter than the sweep, so two fronts are always in flight. Reduced
   motion freezes the grid and the shimmer; the timer still ticks. */
const CHEVRON = Array.from({ length: 9 }, (_, i) => ((i % 3) + Math.abs(Math.floor(i / 3) - 1)) * 90);

function ChatLoader() {
  const [ds, setDs] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDs((d) => d + 1), 100);
    return () => clearInterval(t);
  }, []);
  const s = ds / 10;
  const elapsed = s < 60 ? `${s.toFixed(1)}s` : `${Math.floor(s / 60)}m ${(s % 60).toFixed(1)}s`;
  return (
    <div className="v5-chat-wait" role="status">
      <span className="v5-chat-grid" aria-hidden="true">
        {CHEVRON.map((d, i) => (
          <span key={i} style={{ animationDelay: `${d}ms` }} />
        ))}
      </span>
      <span className="v5-chat-wait-label">Thinking</span>
      <span className="v5-chat-wait-time" aria-hidden="true">
        {elapsed}
      </span>
    </div>
  );
}
