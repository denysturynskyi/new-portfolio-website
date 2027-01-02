'use client';
import { CardCover, CardParallax } from './v5-card-cover';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HoverIcon } from './hover-icon';
import { FunField, fieldNeighbours, openWith } from './v5-fun-field';
import { morph, snapshot, type FunSnapshot } from './v5-fun-morph';
import { TYPE_STEP_MS, TypeText, typeLength } from './v5-type';
import { about, filters, home, pageTitles, works, type Experience, type FunTile, type WorkCategory } from './v5-content';
import { portfolio } from './content';
import { SignaturePad } from './signature-pad';

/* Top-of-page progressive blur: masked backdrop-blur layers (v5.css). */
export function ScrollEdge() {
  return (
    <div className="v5-edge" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className={`v5-edge-blur-${n}`} />
      ))}
    </div>
  );
}

/* Header name: turns white while it sits over something dark (the showreel, dark photos or videos).
   A few points under the text are sampled on scroll and every 300 ms (videos change under it). */
const TONE_SKIP = '.v5-header, .v5-edge';

function pixelLuma(el: HTMLImageElement | HTMLVideoElement, x: number, y: number, ctx: CanvasRenderingContext2D) {
  const r = el.getBoundingClientRect();
  const nw = el instanceof HTMLVideoElement ? el.videoWidth : el.naturalWidth;
  const nh = el instanceof HTMLVideoElement ? el.videoHeight : el.naturalHeight;
  if (!nw || !nh || !r.width || !r.height) return null;
  // object-fit: cover, centred (how the site's media are drawn).
  const k = getComputedStyle(el).objectFit === 'cover' ? Math.max(r.width / nw, r.height / nh) : Math.min(r.width / nw, r.height / nh);
  const sx = (x - r.left - (r.width - nw * k) / 2) / k;
  const sy = (y - r.top - (r.height - nh * k) / 2) / k;
  if (sx < 0 || sy < 0 || sx >= nw || sy >= nh) return null;
  try {
    ctx.clearRect(0, 0, 1, 1);
    ctx.drawImage(el, sx, sy, 1, 1, 0, 0, 1, 1);
    const [R, G, B, A] = ctx.getImageData(0, 0, 1, 1).data;
    if (A < 128) return null;
    return (0.2126 * R + 0.7152 * G + 0.0722 * B) / 255;
  } catch {
    return null;
  }
}

function colorLuma(el: Element | null): number {
  for (let n = el; n; n = n.parentElement) {
    const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
    if (m && (m[3] === undefined || Number(m[3]) > 0.5)) {
      return (0.2126 * +m[0] + 0.7152 * +m[1] + 0.0722 * +m[2]) / 255;
    }
  }
  return 1;
}

export function LogoTone() {
  useEffect(() => {
    const logo = document.querySelector<HTMLElement>('.v5-logo');
    if (!logo) return;
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const range = document.createRange();
    let raf = 0;
    const check = () => {
      raf = 0;
      range.selectNodeContents(logo);
      const box = range.getBoundingClientRect();
      const y = box.top + box.height / 2;
      let sum = 0;
      let n = 0;
      for (const f of [0.1, 0.5, 0.9]) {
        const x = box.left + box.width * f;
        const hits = document.elementsFromPoint(x, y).filter((e) => !e.closest(TONE_SKIP));
        if (!hits.length) continue;
        // Covers have layers: the first one that is not see-through at this point counts.
        let l: number | null = null;
        for (const hit of hits) {
          if (!(hit instanceof HTMLImageElement || hit instanceof HTMLVideoElement)) {
            // Boxes without a colour of their own around the layers.
            if (hit.closest('.v5-case-hero-image, .v5-card-image')) continue;
            break;
          }
          l = pixelLuma(hit, x, y, ctx);
          if (l !== null) break;
        }
        l ??= colorLuma(hits[0]);
        sum += l;
        n += 1;
      }
      if (!n) return;
      // A little hysteresis so a moving video doesn't make the name flicker.
      const l = sum / n;
      const wasDark = logo.dataset.tone === 'dark';
      if (l < (wasDark ? 0.5 : 0.4)) logo.dataset.tone = 'dark';
      else delete logo.dataset.tone;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    queue();
    const timer = window.setInterval(queue, 300);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);
  return null;
}

const NAV = [
  { id: 'work', label: 'Work', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'fun', label: 'Fun', href: '/fun' },
] as const;

/** 'case' is a case page: it sits inside Work, so no item is active and Work leads back home. */
export type NavId = (typeof NAV)[number]['id'] | 'chat' | 'case';

export function HeaderNav({ current }: { current: NavId }) {
  return (
    <div className="v5-header-mid">
      <nav className="v5-nav" aria-label="Main">
        {NAV.map((item) => (
          <a
            key={item.id}
            className="v5-nav-item"
            href={current === 'work' && item.id === 'work' ? '#top' : item.href}
            aria-current={current === item.id ? 'page' : undefined}
          >
            <TypeText text={item.label} />
          </a>
        ))}
      </nav>
      {/* "Ask AI" opens the chat page (Figma 945:19171). */}
      <a className="v5-ask" href="/chat" aria-current={current === 'chat' ? 'page' : undefined}>
        <HoverIcon name="sparkles" trigger=".v5-ask" className="v5-icon" />
        <span className="v5-ask-label">
          <TypeText text="Ask AI" />
        </span>
      </a>
    </div>
  );
}

export function ContactButton() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      // On low screens the panel scrolls; back at the top, or the button would stay scrolled away.
      root.current?.scrollTo(0, 0);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onClick = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
    };
  }, [open]);

  return (
    <div className="v5-contact" data-open={open} ref={root}>
      <button
        ref={toggle}
        type="button"
        className="v5-contact-toggle"
        aria-expanded={open}
        aria-controls="v5-contact-panel"
        onClick={() => setOpen(true)}
        tabIndex={open ? -1 : 0}
      >
        <span>
          <TypeText text="Contact" />
        </span>
        <HoverIcon name="chevrons-up-down" trigger=".v5-contact-toggle" className="v5-icon" />
      </button>
      <div className="v5-contact-panel" id="v5-contact-panel" role="dialog" aria-label="Contact" aria-hidden={!open} inert={!open}>
        <div className="v5-contact-head">
          <span className="v5-contact-title">Greetings</span>
          <button
            type="button"
            className="v5-close"
            aria-label="Close"
            onClick={() => {
              setOpen(false);
              toggle.current?.focus();
            }}
          >
            <HoverIcon name="chevrons-down-up" trigger=".v5-close" className="v5-icon" />
          </button>
        </div>
        <dl className="v5-contact-list">
          <div>
            <dt>Email:</dt>
            <dd>
              <a className="v5-text-link" href={`mailto:${home.email}`}><TypeText text={home.email} /></a>
            </dd>
          </div>
          <div>
            <dt>Phone:</dt>
            <dd>
              <a className="v5-text-link" href={`tel:${home.phone.replace(/[^+\d]/g, '')}`}><TypeText text={home.phone} /></a>
            </dd>
          </div>
        </dl>
        <SignaturePad />
        <dl className="v5-contact-list">
          <div>
            <dt>SM:</dt>
            <dd className="v5-contact-sm">
              <a className="v5-text-link" href={portfolio.linkedin} target="_blank" rel="noopener noreferrer"><TypeText text="LinkedIn" /></a>
              <a className="v5-text-link" href={portfolio.instagram} target="_blank" rel="noopener noreferrer"><TypeText text="Instagram" /></a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export function ScrollDownButton({ target, label }: { target: string; label: string }) {
  return (
    <a className="v5-arrow-button" href={`#${target}`} aria-label={label}>
      <HoverIcon name="arrow-down" trigger=".v5-arrow-button" className="v5-arrow-icon" />
    </a>
  );
}

/* Showreel: the 4:3 video sits in a wider frame and moves up as the frame scrolls through
   the viewport. On hover the glass "Roll the tape" button (CardCta) follows the cursor. Click opens it with sound. */
export function Showreel() {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = frame.current;
    const vid = video.current;
    if (!el || !vid) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const overflow = vid.offsetHeight - el.offsetHeight;
      if (overflow <= 0 || reduce.matches) {
        vid.style.transform = '';
        return;
      }
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      vid.style.transform = `translate3d(0, ${(-progress * overflow).toFixed(1)}px, 0)`;
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="showreel" className="v5-showreel-wrap" aria-label="Showreel">
      <div
        ref={frame}
        className="v5-showreel"
        data-hover={hover}
        role="button"
        tabIndex={0}
        aria-label="Watch showreel"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        <video
          ref={video}
          className="v5-showreel-video"
          src="/assets/v5/showreel.mp4"
          poster="/assets/v5/showreel-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <CardCta label="Roll the tape" />
      </div>
      {open && <ShowreelPlayer onClose={() => setOpen(false)} />}
    </section>
  );
}

function ShowreelPlayer({ onClose }: { onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [onClose]);
  return (
    <div className="v5-player" role="dialog" aria-modal="true" aria-label="Showreel" onClick={onClose}>
      <video
        className="v5-player-video"
        src="/assets/v5/showreel.mp4"
        autoPlay
        controls
        playsInline
        onClick={(e) => e.stopPropagation()}
      />
      <button ref={close} type="button" className="v5-player-close v5-button-grey" onClick={onClose}>
        <TypeText text="Close" />
      </button>
    </div>
  );
}

export function WorkGrid() {
  const [filter, setFilter] = useState<'all' | WorkCategory>('all');
  const shown = works.filter((w) => filter === 'all' || w.categories.includes(filter));
  return (
    <>
      <div className="v5-tabs" role="tablist" aria-label="Filter work">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className="v5-tab"
            onClick={() => setFilter(f.id)}
          >
            <TypeText text={f.label} />
          </button>
        ))}
      </div>
      <div className="v5-grid" id="work-grid" key={filter}>
        {shown.map((w) => {
          const inner = (
            <>
              <div className="v5-card-name">
                <span className="v5-card-logo" aria-hidden="true">
                  <img src={w.logoMono} width="16" height="16" alt="" />
                  <img src={w.logo} width="16" height="16" alt="" />
                </span>
                <h3>
                  <TypeText text={w.title} />
                </h3>
                {w.href ? null : <span className="v5-card-soon">Coming soon</span>}
                <span className="v5-card-tags">
                  {w.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
              </div>
              <div className="v5-card-image">
                <CardCover work={w} />
                <CardCta label={w.href ? undefined : 'Coming soon'} />
              </div>
            </>
          );
          return (
            <article className="v5-card" key={w.id}>
              {w.href ? <a href={w.href}>{inner}</a> : <div>{inner}</div>}
            </article>
          );
        })}
        {shown.length === 0 && <p className="v5-empty">Nothing here yet.</p>}
      </div>
      <CardParallax target="work-grid" layout={filter} />
    </>
  );
}

/* Static grain overlay. */
export function Grain() {
  return <div className="v5-grain" aria-hidden="true" />;
}

/* A thin, light-grey, ragged pencil line trails the cursor. The pen eases toward the pointer,
   so the line is smooth and slightly delayed, and it fades out within a second. */
const TRAIL_LIFE = 700; // ms
const TRAIL_EASE = 0.22; // share of the distance to the cursor the pen covers per frame
/** x, y in page coordinates; j holds fixed random offsets. */
type TrailPoint = { x: number; y: number; t: number; j: number[] };

export function PencilTrail() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduce.matches) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const points: TrailPoint[] = [];
    let raf = 0;
    let target: { x: number; y: number } | null = null;
    let pen: { x: number; y: number } | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(window.innerWidth * dpr);
      cv.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Fixed random offsets per point, so the graphite texture doesn't flicker between frames.
    const jitter = () => Array.from({ length: 6 }, () => Math.random() - 0.5);

    const frame = () => {
      const now = performance.now();
      // Move the pen toward the cursor and drop a point where it is.
      if (target && pen) {
        pen.x += (target.x - pen.x) * TRAIL_EASE;
        pen.y += (target.y - pen.y) * TRAIL_EASE;
        const last = points[points.length - 1];
        if (!last || Math.hypot(pen.x - last.x, pen.y - last.y) > 1.5) {
          points.push({ x: pen.x, y: pen.y, t: now, j: jitter() });
        }
      }
      while (points.length && now - points[0].t > TRAIL_LIFE) points.shift();

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const sy = window.scrollY;
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const life = 1 - (now - b.t) / TRAIL_LIFE;
        if (life <= 0) continue;
        // Small gaps, like graphite catching on paper.
        if (b.j[5] > 0.44) continue;
        // Two faint passes with small offsets make the stroke uneven.
        for (let k = 0; k < 2; k++) {
          const alpha = life * life * (0.38 + b.j[(k + 3) % 6] * 0.24);
          if (alpha <= 0.02) continue;
          ctx.strokeStyle = `rgba(160, 160, 160, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7 + Math.abs(b.j[(k + 1) % 6]) * 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x + a.j[k] * 0.8, a.y - sy + a.j[(k + 2) % 6] * 0.8);
          ctx.lineTo(b.x + b.j[k] * 0.8, b.y - sy + b.j[(k + 2) % 6] * 0.8);
          ctx.stroke();
        }
      }

      const settled = !target || !pen || Math.hypot(target.x - pen.x, target.y - pen.y) < 0.5;
      raf = points.length || !settled ? requestAnimationFrame(frame) : 0;
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      // The drawing pad in Contact has its own ink.
      if ((e.target as Element | null)?.closest?.('.sig')) {
        leave();
        return;
      }
      target = { x: e.clientX, y: e.clientY + window.scrollY };
      if (!pen) pen = { ...target };
      start();
    };
    const leave = () => {
      target = null;
      pen = null;
    };
    // Points are stored in page coordinates, so the line stays on the content while scrolling.
    const scroll = () => {
      if (points.length) start();
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvas} className="v5-trail" aria-hidden="true" />;
}

// Placeholder until each row gets its own text (Denys, 2026-12-20): the Qream points.

/* About: the experience rows, a classic accordion. Each row opens and closes on its own, and
   only the content below it moves, so the page never scrolls or jumps (Denys, 2026-12-21). */
export function ExperienceList({ items }: { items: Experience[] }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const toggle = (id: string) =>
    setOpen((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul className="v5-exp-list">
      {items.map((item) => (
        <ExperienceRow key={item.id} item={item} open={open.has(item.id)} onToggle={() => toggle(item.id)} />
      ))}
    </ul>
  );
}

function ExperienceRow({ item, open, onToggle }: { item: Experience; open: boolean; onToggle: () => void }) {
  const panelId = `exp-${item.id}-more`;
  const details = item.details ?? [];
  const hasMore = details.length > 0;
  return (
    <li className="v5-exp" data-exp={item.id} data-open={open ? '' : undefined}>
      <div className="v5-exp-head">
        <img className="v5-exp-logo" src={item.logo} alt="" width={48} height={48} />
        <div className="v5-exp-name">
          <h3 className="v5-exp-title">{item.title}</h3>
          <p className="v5-exp-years">{item.years}</p>
        </div>
      </div>
      <div className="v5-exp-body">
        <p className="v5-exp-summary">{item.summary}</p>
        {hasMore && (
          <div className="v5-exp-more" id={panelId} inert={!open} aria-hidden={!open}>
            <div className="v5-exp-more-inner">
              <ul className="v5-exp-details">
                {details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {hasMore && (
          <button type="button" className="v5-small-button" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
            <span>
              <TypeText key={open ? 'less' : 'more'} text={open ? 'Less' : 'More'} />
            </span>
            <span className="v5-arrow-xs" aria-hidden="true">
              {open ? (
                <HoverIcon key="less" name="chevrons-down-up" trigger=".v5-small-button" className="v5-xs-icon" />
              ) : (
                <HoverIcon key="more" name="chevrons-up-down" trigger=".v5-small-button" className="v5-xs-icon" />
              )}
            </span>
          </button>
        )}
      </div>
    </li>
  );
}

/* Fun: a tile with its label. Linked tiles get the animated forward arrow. */
export function FunTileCard({ tile, eager = false }: { tile: FunTile; eager?: boolean }) {
  // Pictures load as the page is scrolled to them. The browser's own lazy loading starts so far
  // ahead that it fetches the whole page at once.
  const img = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(eager);
  useEffect(() => {
    const el = img.current;
    if (near || !el) return;
    const seen = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), {
      rootMargin: '500px 0px',
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, [near]);
  const body = (
    <>
      <span className={`v5-fun-img v5-fun-img-${tile.size}`}>
        {/* After a view switch the picture must be there in the first frame of the move. */}
        <img ref={img} src={near ? tile.image : undefined} alt="" decoding={eager ? 'sync' : 'async'} />
      </span>
      <span className="v5-small-button">
        <span>
          <TypeText text={tile.label} />
        </span>
        {tile.href && (
          <span className="v5-arrow-xs" aria-hidden="true">
            <HoverIcon name="forward" trigger=".v5-fun-tile" className="v5-xs-icon" />
          </span>
        )}
      </span>
    </>
  );
  return tile.href ? (
    <a className="v5-fun-tile" data-tile={tile.id} href={tile.href} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <div className="v5-fun-tile" data-tile={tile.id}>{body}</div>
  );
}

/* Case page: back to the top, bottom right (Figma 994:36930). Shows after the first screen. */
export function UpButton() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <button
      type="button"
      className="v5-button-grey v5-up"
      data-on={shown || undefined}
      aria-label="Up to the start of the page"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <TypeText text="Up" />
      <HoverIcon name="arrow-up" trigger=".v5-up" className="v5-icon" />
    </button>
  );
}

/* Case page: section list that marks the section in view. */
export function CaseSidebar({ items }: { items: Array<{ id: string; label: string }> }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);
  return (
    <nav className="v5-case-side" aria-label="Case sections">
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* Marks blocks for the scroll reveal and shows each one once it enters the viewport.
   Blocks that come in together are staggered by 60ms, up to four steps. */
const REVEAL = [
  '.v5-showreel-wrap',
  '.v5-work-top',
  '.v5-tab',
  '.v5-card',
  '.v5-about > :not(.v5-stack-list)',
  '.v5-stack-card',
  '.v5-logos',
  '.v5-exp',
  '.v5-fun-tile',
  '.v5-case-intro > *',
  '.v5-case-text',
  '.v5-case-card',
  '.v5-case-flow',
  '.v5-case-image:not(.v5-case-card *)',
  '.v5-case-side',
  '.v5-shot',
  '.v5-chapter > .v5-ttl',
  '.v5-chapter-lead > *',
  '.v5-split-text > *',
  '.v5-facts > div',
  '.v5-steps > li',
  '.v5-footer > *',
].join(',');

export function RevealObserver() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
    const observer = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting);
        shown.forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          const delay = Math.min(i, 6) * 90;
          el.style.setProperty('--reveal-delay', `${delay}ms`);
          el.dataset.revealed = '';
          // Once in place, hand the element back its own transitions (hover, press).
          window.setTimeout(() => {
            el.dataset.settled = '';
          }, delay + 1200);
          observer.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -10px 0px' },
    );
    const watch = (el: HTMLElement) => {
      if (el.dataset.reveal !== undefined) return;
      el.dataset.reveal = '';
      observer.observe(el);
    };
    root.classList.add('v5-reveal-ready');
    // Start once the preloader has gone, so the first blocks rise in view.
    // The preloader's clock starts when the inline script sets data-v5-go (fonts ready).
    const shell = document.querySelector('.v5');
    const wait = shell ? parseFloat(getComputedStyle(shell).getPropertyValue('--preload')) || 0 : 0;
    let timer = 0;
    const schedule = () => {
      const goAt = (window as Window & { __v5GoAt?: number }).__v5GoAt ?? performance.now();
      timer = window.setTimeout(() => els.forEach(watch), Math.max(0, goAt + wait - 150 - performance.now()));
    };
    const goMo = new MutationObserver(() => {
      if (root.dataset.v5Go === undefined) return;
      goMo.disconnect();
      schedule();
    });
    if (root.dataset.v5Go !== undefined) schedule();
    else goMo.observe(root, { attributes: true, attributeFilter: ['data-v5-go'] });
    // Cards that appear later (filter tabs) are shown straight away.
    const mo = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.dataset.reveal === undefined) {
          el.dataset.reveal = '';
          el.dataset.revealed = '';
          el.dataset.settled = '';
        }
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      goMo.disconnect();
      observer.disconnect();
      mo.disconnect();
      root.classList.remove('v5-reveal-ready');
    };
  }, []);
  return null;
}

/* Page transitions. A click on a link to another V5 page closes the curtain over the current
   page with the new page's title, then navigates; the new page opens with the same curtain
   (its preloader in "page" mode), so the two halves read as one move. */
const LEAVE_MIN_MS = 620;
const LEAVE_TYPE_DELAY = 180;
const TYPE_MS = 320;

const LEAVE_FADE_MS = 260; // keep in step with --v5-leave-fade in v5.css

export function PageTransitions() {
  const [target, setTarget] = useState<{ title: string; sub?: string } | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      const page = pageTitles[url.pathname.replace(/\/$/, '') || '/'];
      if (!page || reduce.matches) return;
      e.preventDefault();
      // The page being left fades out first (like ponder.dk), then the curtain closes over it.
      document.documentElement.dataset.v5Leaving = '';
      setTarget(page);
      window.clearTimeout(timer);
      const letters = typeLength(page.title) + typeLength(page.sub ?? '');
      const wait = LEAVE_FADE_MS + Math.max(LEAVE_MIN_MS, LEAVE_TYPE_DELAY + letters * TYPE_STEP_MS + TYPE_MS);
      timer = window.setTimeout(() => location.assign(url.href), wait);
    };
    // Warm the next page while the pointer is on its link.
    const prefetched = new Set<string>();
    const onOver = (e: PointerEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const url = new URL(a.href, location.href);
      const key = url.pathname;
      if (url.origin !== location.origin || key === location.pathname || prefetched.has(key)) return;
      if (!pageTitles[key.replace(/\/$/, '') || '/']) return;
      prefetched.add(key);
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = key;
      document.head.appendChild(link);
    };
    // Coming back from the next page out of the back-forward cache: open the curtain again.
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      delete document.documentElement.dataset.v5Leaving;
      setTarget(null);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('pointerover', onOver);
    window.addEventListener('pageshow', onShow);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);

  return (
    <div className="v5-curtain v5-leave" aria-hidden="true" data-on={target ? '' : undefined}>
      <div className="v5-curtain-card" />
      {target ? (
        <div className="v5-curtain-txt">
          <p className="v5-h">
            <TypeText text={target.title} />
          </p>
          {target.sub ? (
            <p className="v5-sub">
              <TypeText text={target.sub} from={typeLength(target.title)} />
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/* Case logo bar: one glass label under the bar (after dmcg.co). It grows out of a dot under the
   first logo you point at, then slides to the next one and resizes while the name cross-fades.
   No label for the case you are on. Driven straight on the DOM, so moving never re-renders. */
export function CaseNavLabel() {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const nav = el?.parentElement;
    if (!el || !nav) return;
    const pill = el.querySelector<HTMLElement>('.v5-case-nav-label-pill')!;
    const txt = el.querySelector<HTMLElement>('.v5-case-nav-label-txt')!;
    const measure = el.querySelector<HTMLElement>('.v5-case-nav-label-measure')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let shown = false;
    let current: Element | null = null;
    let hideTimer = 0;

    const show = (item: HTMLElement) => {
      window.clearTimeout(hideTimer);
      if (item === current) return;
      current = item;
      const label = item.getAttribute('aria-label') ?? '';
      const x = item.offsetLeft + item.offsetWidth / 2;
      measure.textContent = label;
      const width = Math.ceil(measure.getBoundingClientRect().width) + 24;
      if (!shown) {
        // Appear where the pointer is: no slide, start as a dot.
        el.style.transition = 'none';
        pill.style.transition = 'none';
        el.style.transform = `translateX(${x}px)`;
        pill.style.width = '24px';
        void el.offsetWidth;
        el.style.transition = '';
        pill.style.transition = '';
        shown = true;
        el.dataset.on = '';
      } else {
        el.style.transform = `translateX(${x}px)`;
      }
      pill.style.width = `${width}px`;
      txt.textContent = label;
      // The logos resize on hover (dock), so aim again once they have settled.
      window.setTimeout(() => {
        if (current === item) el.style.transform = `translateX(${item.offsetLeft + item.offsetWidth / 2}px)`;
      }, 280);
      if (!reduce.matches) {
        txt.animate(
          [
            { opacity: 0, filter: 'blur(2px)' },
            { opacity: 1, filter: 'blur(0px)' },
          ],
          { duration: 240, delay: 60, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' },
        );
      }
    };
    const hide = () => {
      hideTimer = window.setTimeout(() => {
        shown = false;
        current = null;
        delete el.dataset.on;
      }, 80);
    };
    const target = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>('.v5-case-nav-item') ?? null;
    const onOver = (e: Event) => {
      const item = target(e);
      if (!item) return;
      if (item.hasAttribute('aria-current')) hide();
      else show(item);
    };
    nav.addEventListener('pointerover', onOver);
    nav.addEventListener('focusin', onOver);
    nav.addEventListener('pointerleave', hide);
    nav.addEventListener('focusout', hide);
    return () => {
      window.clearTimeout(hideTimer);
      nav.removeEventListener('pointerover', onOver);
      nav.removeEventListener('focusin', onOver);
      nav.removeEventListener('pointerleave', hide);
      nav.removeEventListener('focusout', hide);
    };
  }, []);

  return (
    <span ref={root} className="v5-case-nav-label" aria-hidden="true">
      <span className="v5-case-nav-label-pill">
        <span className="v5-case-nav-label-txt" />
      </span>
      <span className="v5-case-nav-label-measure" />
    </span>
  );
}

/* Glass button on a case card ("Read the story") and on the showreel ("Roll the tape"): shows on hover, starts where the pointer comes
   in and follows it with a little lag, like the showreel button. Mouse only. */
export function CardCta({ label = 'Read the story' }: { label?: string }) {
  const btn = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const b = btn.current;
    const box = b?.parentElement;
    if (!b || !box) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const place = () => {
      b.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0)`;
    };
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      place();
      raf = Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const target = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    };
    const enter = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType !== 'mouse') return;
      target(e);
      x = tx;
      y = ty;
      place();
      box.dataset.cta = '';
    };
    const move = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType !== 'mouse') return;
      if (box.dataset.cta === undefined) enter(e);
      target(e);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      delete box.dataset.cta;
    };
    box.addEventListener('pointerenter', enter);
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', leave);
    return () => {
      box.removeEventListener('pointerenter', enter);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span ref={btn} className="v5-card-cta" aria-hidden="true">
      <span>
        <TypeText text={label} />
      </span>
    </span>
  );
}

/* Asks FunParallax to place everything at once instead of on the next frame. */
const FUN_PLACE = 'v5-fun-place';

/* Fun page scroll motion (after codrops "On-Scroll Columns & Rows"): the columns fall out of
   step while the grid crosses the screen and end on one line. Each one drifts up by as much as it
   is taller than the shortest, and is there by the time the end of the grid comes into view.
   Each picture slides from up to +30px to -30px inside its frame while its card crosses the
   screen. Linear and tied to scroll. Columns only when they sit side by side; nothing at all
   for reduced motion. */
export function FunParallax({ target, layout = '' }: { target: string; layout?: string }) {
  useLayoutEffect(() => {
    const grid = document.getElementById(target);
    if (!grid || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cols = Array.from(grid.querySelectorAll<HTMLElement>('.v5-fun-col'));
    const imgs = Array.from(grid.querySelectorAll<HTMLElement>('.v5-fun-img img'));
    const wide = matchMedia('(min-width: 761px)');
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      const g = grid.getBoundingClientRect();
      const heights = cols.map((col) => col.offsetHeight);
      const low = Math.min(...heights);
      const gp = clamp((vh - g.top) / low);
      cols.forEach((col, i) => {
        const drift = wide.matches ? (heights[i] - low) * gp : 0;
        col.style.transform = drift ? `translate3d(0, ${-drift.toFixed(1)}px, 0)` : '';
      });
      // The next section follows the columns where they end, not where the tallest one began.
      const spare = wide.matches ? `${low - Math.max(...heights)}px` : '';
      if (grid.style.marginBottom !== spare) grid.style.marginBottom = spare;
      for (const img of imgs) {
        const r = img.parentElement!.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const p = clamp((vh - r.top) / (vh + r.height));
        // Up to 30px, but never past the crop (--v5-fun-z in v5.css).
        const most = Math.min(30, r.height * (img.closest('.v5-fun-img-vertical') ? 0.05 : 0.09));
        img.style.setProperty('--v5-py', `${(most - p * most * 2).toFixed(1)}px`);
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    addEventListener(FUN_PLACE, update);
    wide.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      removeEventListener(FUN_PLACE, update);
      wide.removeEventListener('change', queue);
      cols.forEach((c) => (c.style.transform = ''));
      grid.style.marginBottom = '';
      imgs.forEach((i) => i.style.removeProperty('--v5-py'));
    };
  }, [target, layout]);
  return null;
}

/* Fun page views (Figma 973:989): three columns (apps icon), four smaller columns (Denys's
   4-column dot icon) and the infinite gallery (panorama icon, FunField). Both
   run the same list down the columns, so the shots of a project stay together. */
type FunView = 'three' | 'four' | 'gallery';

const FUN_VIEWS: Array<{ id: FunView; icon: 'apps' | 'columns' | 'panorama'; label: string }> = [
  { id: 'three', icon: 'apps', label: 'Cards' },
  { id: 'four', icon: 'columns', label: 'Cards in four columns' },
  { id: 'gallery', icon: 'panorama', label: 'Infinite gallery' },
];

function inColumns(tiles: FunTile[], starts: string[]) {
  const at = [0, ...starts.map((id) => tiles.findIndex((t) => t.id === id)), tiles.length];
  return at.slice(1).map((end, i) => tiles.slice(at[i], end));
}

/* Order for the infinite gallery: picks tiles one by one so that shots of the same project
   (same label) and photos don't end up next to each other. */
function spread(tiles: FunTile[]) {
  const kind = (t: FunTile) => (t.size === 'vertical' ? 'photo' : t.label);
  const left = [...tiles];
  const out: FunTile[] = [];
  while (left.length) {
    const count = (t: FunTile) => left.filter((x) => kind(x) === kind(t)).length;
    const near = fieldNeighbours(out.length, tiles.length).map((i) => out[i]).filter(Boolean).map(kind);
    const free = left.filter((t) => !near.includes(kind(t)));
    // The most common project first, so it doesn't pile up at the end.
    const next = (free.length ? free : left).reduce((a, b) => (count(b) > count(a) ? b : a));
    out.push(...left.splice(left.indexOf(next), 1));
  }
  return out;
}

export function FunGallery({
  tiles,
  columnStarts,
}: {
  tiles: FunTile[];
  columnStarts: { three: string[]; four: string[] };
}) {
  const [view, setView] = useState<FunView>('three');
  const root = useRef<HTMLDivElement>(null);
  const cols = inColumns(tiles, view === 'four' ? columnStarts.four : columnStarts.three);

  const tabs = useRef<HTMLDivElement>(null);
  // Where the tabs and the cards were when the switch was pressed.
  const before = useRef<{ tabsTop: number; cards: FunSnapshot; gallery: boolean } | null>(null);
  const [switched, setSwitched] = useState(false);
  const [fieldTiles, setFieldTiles] = useState<FunTile[]>([]);

  // Phones show all cards in one layout, so there is no "4 columns" tab (v5.css hides it).
  useEffect(() => {
    const phone = matchMedia('(max-width: 760px)');
    const leaveFour = () => {
      if (phone.matches) setView((v) => (v === 'four' ? 'three' : v));
    };
    phone.addEventListener('change', leaveFour);
    return () => phone.removeEventListener('change', leaveFour);
  }, []);

  const change = (next: FunView) => {
    const el = root.current;
    if (next === view || !el || !tabs.current) return;
    const cards = snapshot(el);
    if (next === 'gallery') {
      const at = (tile: FunTile) => {
        const c = cards.get(tile.id);
        return c ? { x: (c.left + c.width / 2) / innerWidth, y: (c.top + c.height / 2) / innerHeight } : null;
      };
      setFieldTiles(openWith(spread(tiles), at, innerWidth <= 760));
    }
    before.current = {
      tabsTop: tabs.current.getBoundingClientRect().top,
      cards,
      gallery: view === 'gallery',
    };
    // The page keeps its height under the gallery, so nothing shifts while it fades over.
    el.style.minHeight = next === 'gallery' ? `${el.offsetHeight}px` : '';
    setSwitched(true);
    setView(next);
  };

  // Every picture is ready by the time a tab is pressed.
  const warm = useRef(false);
  const preload = () => {
    if (warm.current) return;
    warm.current = true;
    for (const tile of tiles) new Image().src = tile.image;
  };

  useLayoutEffect(() => {
    const el = tabs.current;
    const from = before.current;
    before.current = null;
    if (!el || !root.current || !from) return;
    // The column views differ in height and order, so a switch made mid-scroll restarts at the
    // first row. The gallery hides the page, so leaving it always lands there.
    const grid = root.current.querySelector('.v5-fun');
    if (grid) {
      const start = grid.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(grid).scrollMarginTop);
      if (from.gallery || scrollY > start) scrollTo({ top: start, behavior: 'instant' });
      dispatchEvent(new Event(FUN_PLACE));
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    morph(root.current, from.cards);
    // The gallery pins the tabs under the header: they glide there instead of jumping.
    const by = from.tabsTop - el.getBoundingClientRect().top;
    if (Math.abs(by) < 1) return;
    el.animate([{ transform: `translateY(${by}px)` }, { transform: 'none' }], {
      duration: 720,
      easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
    });
  }, [view]);

  return (
    <div ref={root} className="v5-fun-root">
      <div
        ref={tabs}
        className="v5-tabs v5-fun-tabs"
        role="tablist"
        aria-label="Gallery view"
        onPointerEnter={preload}
        onFocus={preload}
      >
        {FUN_VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={view === v.id}
            aria-label={v.label}
            data-view={v.id}
            className="v5-tab v5-tab-icon"
            onClick={() => change(v.id)}
          >
            <HoverIcon name={v.icon} trigger=".v5-tab" />
          </button>
        ))}
      </div>
      {view === 'gallery' ? (
        <FunField>
          {fieldTiles.map((tile) => (
            <FunTileCard key={tile.id} tile={tile} eager={switched} />
          ))}
        </FunField>
      ) : (
        <>
          <section id="fun-grid" className="v5-fun" data-view={view} aria-label="Side work" key={view}>
            {cols.map((col, i) => (
              <div key={i} className="v5-fun-col">
                {col.map((tile) => (
                  <FunTileCard key={tile.id} tile={tile} eager={switched} />
                ))}
              </div>
            ))}
          </section>
          <FunParallax target="fun-grid" layout={view} />
        </>
      )}
    </div>
  );
}
