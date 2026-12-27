'use client';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { CHECK_TIMES, CheckWriteIcon, playRange } from './animated-icons';
import { PAD_H as H, PAD_W as W, packDrawing, type Pt } from './drawing-link';
import { WEB3FORMS_KEY } from './header-email-button';

/* ══ Signature pad ════════════════════════════════════════
   "Signature pad" from Bencho (bencho.dev/blocks/signature), MIT licensed. Here it is a place
   to draw anything, not to sign (Denys, 2026-12-27), so the wording and the ending changed.

   The ink thins as the pen moves faster and pools as it slows, the
   way a real nib does — which is most of what makes a scribble read
   as drawn by hand rather than a trace of the mouse.

   ── AND THEN IT GETS OUT OF THE WAY ─────────────────────
   Send folds the pad into a small pill that says Sent — the whole
   card shrinking into the confirmation. Press the pill to draw
   again. (The original folds after a pause; people pause while they
   draw, and nothing should leave the page without a press.)

   ── CLEAR REWINDS ───────────────────────────────────────
   Clear does not wipe. The ink un-draws, last point first, all
   the way back to the first touch — the drawing taken back
   in the order it was given.

   ── SVG, NOT A CANVAS ───────────────────────────────────
   Every segment is its own short curve with its own width. An
   SVG is crisp at any scale and its ink is currentColor. */

/* where the line is, in the block's own pixels */
const LINE_Y = 128;
const INSET = 28;
/* what the pad folds into */
const PILL_W = 112;
const PILL_H = 40;

/* Drawings share the 250 free Web3Forms messages a month with the chat's "Write to Denys" form,
   so one browser gets three a day. */
const DAY_LIMIT = 3;
const LIMIT_KEY = 'v5-drawings';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'limit';
const SEND_LABEL: Record<Status, string> = {
  idle: 'Send',
  sending: 'Sending...',
  sent: 'Send',
  error: 'Try again',
  limit: 'Enough for today',
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (k: number) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

function sentToday() {
  try {
    const [day, n] = (localStorage.getItem(LIMIT_KEY) ?? '').split(':');
    return day === new Date().toDateString() ? Number(n) || 0 : 0;
  } catch {
    return 0;
  }
}
function countSent() {
  try {
    localStorage.setItem(LIMIT_KEY, `${new Date().toDateString()}:${sentToday() + 1}`);
  } catch {
    /* private mode: no limit then */
  }
}

/* one stroke as short quadratic pieces through the midpoints,
   each as wide as the pen was there */
function pieces(s: Pt[], upto: number, key: string) {
  const out: ReactNode[] = [];
  const n = Math.min(s.length, upto);
  if (n <= 0) return out;
  if (n === 1 || s.length === 1) {
    out.push(<circle key={key} cx={s[0].x} cy={s[0].y} r={s[0].w / 2} fill="currentColor" stroke="none" />);
    return out;
  }
  for (let i = 1; i < n; i++) {
    const a = s[i - 1];
    const b = s[i];
    const start = i === 1 ? a : { x: (s[i - 2].x + a.x) / 2, y: (s[i - 2].y + a.y) / 2 };
    const end = i === s.length - 1 ? b : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    out.push(
      <path
        key={`${key}-${i}`}
        d={`M${start.x.toFixed(1)} ${start.y.toFixed(1)}Q${a.x.toFixed(1)} ${a.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`}
        strokeWidth={((a.w + b.w) / 2).toFixed(2)}
      />,
    );
  }
  return out;
}

/** The ink on its own; the page behind the emailed link draws with it too. */
export function Ink({ strokes, cut = Infinity, label }: { strokes: Pt[][]; cut?: number; label: string }) {
  /* draw up to the cut, stroke by stroke */
  const ink: ReactNode[] = [];
  let left = cut;
  strokes.forEach((s, i) => {
    if (left <= 0) return;
    ink.push(...pieces(s, left, String(i)));
    left -= s.length;
  });
  return (
    <svg
      className="sig-ink"
      viewBox={`0 0 ${W} ${H}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      {ink}
    </svg>
  );
}

function SentCheck() {
  const ref = useRef<SVGSVGElement>(null);
  /* the tick writes itself once the pill has nearly arrived */
  useEffect(() => {
    const timer = window.setTimeout(() => playRange(ref.current, CHECK_TIMES), 460);
    return () => clearTimeout(timer);
  }, []);
  return <CheckWriteIcon ref={ref} className="sig-check" />;
}

export function SignaturePad({
  /* how heavy the pen is, 0..100 */
  pen = 50,
  /* how much the hand's wobble is taken out, 0..100 */
  smooth = 50,
  /* how fast Clear un-draws, 0..100 */
  rewind = 50,
  corner = 8,
}: {
  pen?: number;
  smooth?: number;
  rewind?: number;
  corner?: number;
} = {}) {
  const pad = useRef<HTMLDivElement>(null);
  const strokes = useRef<Pt[][]>([]);
  const [, setV] = useState(0);
  const redraw = () => setV((v) => v + 1);
  const [cut, setCut] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const down = useRef(false);
  const last = useRef({ x: 0, y: 0, t: 0, w: 0 });
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /* the pen's two widths, both of which move with the knob so
     neither end of it is a pen that cannot vary */
  const widths = () => {
    const p = clamp(pen, 0, 100) / 100;
    return { thin: 0.8 + p * 2, thick: 2.2 + p * 5 };
  };

  /* the pointer, in the block's own pixels */
  const local = (e: PointerEvent) => {
    const r = pad.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height };
  };

  const rewinding = cut !== null;
  const total = strokes.current.reduce((n, s) => n + s.length, 0);
  const inked = total > 0;
  const sent = status === 'sent';
  /* on its way: the ink has softened to a tint, and the pad has not yet folded away */
  const settled = status === 'sending' || sent;
  const ready = inked && !rewinding && !settled;

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (rewinding || settled || down.current || e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* a scripted pointer */
    }
    down.current = true;
    setStatus('idle');
    const p = local(e);
    const { thin, thick } = widths();
    const w = (thin + thick) / 2;
    last.current = { ...p, t: performance.now(), w };
    strokes.current.push([{ ...p, w }]);
    redraw();
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!down.current) return;
    const raw = local(e);
    const l = last.current;
    /* smoothing: the pen follows the hand on a lag */
    const k = 1 - (clamp(smooth, 0, 100) / 100) * 0.75;
    /* past the edge the pen stays on the paper, so what is sent is what was seen */
    const x = clamp(l.x + (raw.x - l.x) * k, 0, W);
    const y = clamp(l.y + (raw.y - l.y) * k, 0, H);
    const d = Math.hypot(x - l.x, y - l.y);
    if (d < 0.8) return;
    const t = performance.now();
    const v = d / Math.max(1, t - l.t);
    const { thin, thick } = widths();
    /* fast is thin, slow pools; and the width itself eases, so
       a single quick frame cannot make a notch in the line */
    const target = thick - (thick - thin) * clamp(v / 1.6, 0, 1);
    const w = l.w + (target - l.w) * 0.35;
    last.current = { x, y, t, w };
    strokes.current[strokes.current.length - 1].push({ x, y, w });
    redraw();
  };

  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* never captured */
    }
    down.current = false;
  };

  const clear = () => {
    if (!ready) return;
    setStatus('idle');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      strokes.current = [];
      redraw();
      return;
    }
    const n = total;
    const per = 2 + ((100 - clamp(rewind, 0, 100)) / 100) * 8;
    const dur = clamp(n * per, 350, 2400);
    const t0 = performance.now();
    const step = (t: number) => {
      const k = clamp((t - t0) / dur, 0, 1);
      setCut(Math.round(n * (1 - ease(k))));
      if (k < 1) {
        raf.current = requestAnimationFrame(step);
        return;
      }
      strokes.current = [];
      setCut(null);
    };
    raf.current = requestAnimationFrame(step);
  };

  const send = async () => {
    if (!ready) return;
    if (sentToday() >= DAY_LIMIT) {
      setStatus('limit');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'Someone drew you a picture (portfolio)',
          from_name: 'Portfolio drawing',
          message: `Open the drawing: ${location.origin}/drawing#${packDrawing(strokes.current)}`,
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (!res.ok || !data.success) throw new Error('not sent');
      countSent();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  /* the pill, pressed: the ink goes while nobody can see it,
     and the pad opens back out empty */
  const again = () => {
    strokes.current = [];
    setStatus('idle');
  };

  const r = clamp(corner, 0, 28);
  /* the buttons sit 10 in: concentric once there is a curve */
  const inner = Math.max(0, r - 10 * Math.min(1, r / 20));

  return (
    /* a fixed frame, so folding into the pill never moves the panel around it */
    <div className="sig-frame" style={{ width: W, height: H }}>
      <div
        ref={pad}
        className="sig"
        data-inked={ready || undefined}
        data-started={inked || undefined}
        data-settled={settled || undefined}
        data-sent={sent || undefined}
        style={
          {
            /* width and height, never a scale: the corner has to stay
               a corner all the way down to the pill */
            width: sent ? PILL_W : W,
            height: sent ? PILL_H : H,
            '--r': sent ? `${PILL_H / 2}px` : `${r}px`,
            '--inner': `${Math.min(14, inner)}px`,
          } as CSSProperties
        }
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* everything drawn on the pad, on one layer centred in the
            card: sent, it shrinks with the card into the pill's
            middle instead of being cut off by its edges */}
        <div className="sig-face" style={{ width: W, height: H }}>
          <span className="sig-line" style={{ top: LINE_Y, left: INSET, right: INSET }} aria-hidden="true" />
          <span className="sig-hint" aria-hidden="true">
            Draw something
          </span>
          <Ink strokes={strokes.current} cut={cut ?? Infinity} label={inked ? 'Your drawing' : 'Empty drawing pad'} />
        </div>
        <button
          type="button"
          className="sig-button sig-clear"
          tabIndex={ready ? 0 : -1}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={clear}
        >
          Clear
        </button>
        <button
          type="button"
          className="sig-button sig-send"
          tabIndex={ready ? 0 : -1}
          aria-live="polite"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={send}
        >
          {SEND_LABEL[status]}
        </button>
        <span className="sig-said" aria-live="polite">
          {sent && (
            <button
              type="button"
              className="sig-pill"
              aria-label="Sent. Draw again"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={again}
            >
              <SentCheck />
              Sent
            </button>
          )}
        </span>
      </div>
    </div>
  );
}
