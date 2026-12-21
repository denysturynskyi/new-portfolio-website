import type { ReactNode } from 'react';
import './v5.css';
import { home } from './v5-content';
import { ContactButton, Grain, HeaderNav, PencilTrail, RevealObserver, ScrollEdge, type NavId } from './v5-home';

export function SectionTitle({
  title,
  subtitle,
  as: Tag = 'h2',
  id,
}: {
  title: string;
  subtitle: string;
  as?: 'h1' | 'h2';
  id?: string;
}) {
  return (
    <div className="v5-ttl">
      <Tag className="v5-h" id={id}>{title}</Tag>
      <p className="v5-sub">{subtitle}</p>
    </div>
  );
}

/* Short text block with a title, used for "Where I’m at" and "What else...". */
export function NoteSection({ id, title, subtitle, text }: { id: string; title: string; subtitle: string; text: string[] }) {
  return (
    <section id={id} className="v5-about" aria-labelledby={`${id}-title`}>
      <SectionTitle title={title} subtitle={subtitle} id={`${id}-title`} />
      <div className="v5-about-text">
        {text.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
    </section>
  );
}

/* Preloader (Figma 945:18517): name on a white card inside a grey frame. Pure CSS timeline,
   so it never waits on scripts. The first page of a visit plays it in full; later pages
   in the same tab get a short version (the inline script marks <html> before paint). */
const PRELOAD_SCRIPT = `try{var k='v5-seen';if(sessionStorage.getItem(k))document.documentElement.dataset.v5Quick='';sessionStorage.setItem(k,'1')}catch(e){}`;

function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PRELOAD_SCRIPT }} />
      <div className="v5-preloader" aria-hidden="true">
        <div className="v5-preloader-card" />
        <div className="v5-preloader-txt">
          <p className="v5-h">{home.name}</p>
          <p className="v5-sub">{home.role}</p>
        </div>
      </div>
    </>
  );
}

/* Header, footer and page effects shared by the V5 pages. */
export function V5Shell({ current, children }: { current: NavId; children: ReactNode }) {
  return (
    <div className="v5">
      <Preloader />
      <ScrollEdge />
      <PencilTrail />
      <Grain />
      <RevealObserver />
      <header className="v5-header">
        <a className="v5-logo" href={current === 'work' ? '#top' : '/'}>{home.name}</a>
        <HeaderNav current={current} />
        <div className="v5-header-end">
          <ContactButton />
        </div>
      </header>
      <main id="top">{children}</main>
      <footer className="v5-footer">
        <div className="v5-social">
          {home.social.map((s) => (
            <a
              key={s.label}
              className="v5-button-grey"
              href={s.href}
              {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {s.label}
            </a>
          ))}
        </div>
        <p className="v5-footer-name">{home.footer}</p>
      </footer>
    </div>
  );
}
