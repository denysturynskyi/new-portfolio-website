'use client';
import { useEffect, useRef, useState } from 'react';
import { HoverIcon } from './hover-icon';
import { filters, home, works, type WorkCategory } from './v5-content';
import { portfolio } from './content';

/* Top-of-page blur on scroll: three masked backdrop-blur layers plus a white wash. */
export function ScrollEdge() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 4);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <div className="v5-edge" data-visible={visible} aria-hidden="true">
      <span className="v5-edge-blur v5-edge-blur-1" />
      <span className="v5-edge-blur v5-edge-blur-2" />
      <span className="v5-edge-blur v5-edge-blur-3" />
      <span className="v5-edge-wash" />
    </div>
  );
}

const NAV = [
  { label: 'Work', target: 'work' },
  { label: 'About', target: 'about' },
  { label: 'Fun', target: '' },
];

export function HeaderNav() {
  const [active, setActive] = useState('work');
  useEffect(() => {
    const update = () => {
      const about = document.getElementById('about');
      if (!about) return;
      setActive(about.getBoundingClientRect().top < window.innerHeight * 0.6 ? 'about' : 'work');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <nav className="v5-nav" aria-label="Main">
      {NAV.map((item) =>
        item.target ? (
          <a
            key={item.label}
            className="v5-nav-item"
            href={`#${item.target}`}
            aria-current={active === item.target ? 'true' : undefined}
          >
            {item.label}
          </a>
        ) : (
          <span key={item.label} className="v5-nav-item" aria-disabled="true" title="Soon">
            {item.label}
          </span>
        ),
      )}
    </nav>
  );
}

export function ContactButton() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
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
        Contact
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
              <a className="v5-text-link" href={`mailto:${home.email}`}>{home.email}</a>
            </dd>
          </div>
          <div>
            <dt>Phone:</dt>
            <dd>
              <a className="v5-text-link" href={`tel:${home.phone.replace(/[^+\d]/g, '')}`}>{home.phone}</a>
            </dd>
          </div>
        </dl>
        <dl className="v5-contact-list">
          <div>
            <dt>SM:</dt>
            <dd className="v5-contact-sm">
              <a className="v5-text-link" href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="v5-text-link" href={portfolio.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export function ScrollDownButton() {
  return (
    <a className="v5-arrow-button" href="#showreel" aria-label="Scroll to showreel">
      <HoverIcon name="arrow-down" trigger=".v5-arrow-button" className="v5-arrow-icon" />
    </a>
  );
}

/* Showreel: the 4:3 video sits in a wider frame and moves up as the frame scrolls through
   the viewport. On hover the "Watch showreel" button follows the cursor. Click opens it with sound. */
export function Showreel() {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const button = useRef<HTMLSpanElement>(null);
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

  // Cursor-following button, eased toward the pointer; returns to the centre on leave.
  useEffect(() => {
    const el = frame.current;
    const btn = button.current;
    if (!el || !btn) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      btn.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0)`;
      raf = Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      tx = e.clientX - (rect.left + rect.width / 2);
      ty = e.clientY - (rect.top + rect.height / 2);
      go();
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      go();
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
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
        <span ref={button} className="v5-play" aria-hidden="true">
          Watch showreel
        </span>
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
      <button ref={close} type="button" className="v5-player-close" onClick={onClose}>
        Close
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
            {f.label}
          </button>
        ))}
      </div>
      <div className="v5-grid" key={filter}>
        {shown.map((w) => {
          const inner = (
            <>
              <div className="v5-card-name">
                <img src={w.logo} width="16" height="16" alt="" />
                <h3>{w.title}</h3>
              </div>
              <div className="v5-card-image">
                <img src={w.image} alt="" loading="lazy" />
              </div>
            </>
          );
          return (
            <article className="v5-card" key={w.id}>
              {w.href ? <a href={w.href}>{inner}</a> : inner}
            </article>
          );
        })}
        {shown.length === 0 && <p className="v5-empty">Nothing here yet.</p>}
      </div>
    </>
  );
}
