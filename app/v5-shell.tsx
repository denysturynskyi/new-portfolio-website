import type { ReactNode } from 'react';
import './v5.css';
import { home, pageTitles } from './v5-content';
import { ContactButton, Grain, HeaderNav, PageTransitions, PencilTrail, RevealObserver, ScrollEdge, type NavId } from './v5-home';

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

/* Preloader (Figma 945:18517) and page transitions. A white sheet with a grey frame and a title.
   The first page of a visit shows the name and role; any later page shows its own title, so a
   click (which closes the curtain over the old page with the new title, see PageTransitions)
   reads as one move. The inline script picks the mode before paint and starts the CSS timeline
   only once the heading fonts are ready, so nothing swaps fonts mid-animation. */
const PRELOAD_SCRIPT = `(function(){var d=document.documentElement,k='v5-seen';try{d.dataset.v5Load=sessionStorage.getItem(k)?'page':'intro';sessionStorage.setItem(k,'1')}catch(e){d.dataset.v5Load='intro'}
var done=0;function go(){if(done)return;done=1;requestAnimationFrame(function(){requestAnimationFrame(function(){window.__v5GoAt=performance.now();d.dataset.v5Go=''})})}
setTimeout(go,1200);try{Promise.all([document.fonts.load('400 28px "Libre Baskerville"'),document.fonts.load('400 16px Geist')]).then(go,go)}catch(e){go()}})()`;

function Preloader({ path }: { path: string }) {
  const page = pageTitles[path];
  return (
    <>
      <div className="v5-curtain v5-preloader" aria-hidden="true">
        <div className="v5-curtain-card" />
        <div className="v5-curtain-txt v5-preloader-intro">
          <p className="v5-h">{home.name}</p>
          <p className="v5-sub">{home.role}</p>
        </div>
        <div className="v5-curtain-txt v5-preloader-page">
          <p className="v5-h">{page?.title ?? home.name}</p>
          {page?.sub ? <p className="v5-sub">{page.sub}</p> : null}
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: PRELOAD_SCRIPT }} />
      <noscript>
        <style>{'.v5-preloader{display:none}'}</style>
      </noscript>
    </>
  );
}

/* Header, footer and page effects shared by the V5 pages. */
export function V5Shell({ current, path, children }: { current: NavId; path: string; children: ReactNode }) {
  return (
    <div className="v5">
      <Preloader path={path} />
      <PageTransitions />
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
