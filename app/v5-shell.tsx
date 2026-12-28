import type { ReactNode } from 'react';
import './v5.css';
import { home, pageTitles } from './v5-content';
import { TypeText, typeLength } from './v5-type';
import { ContactButton, Grain, HeaderNav, LogoTone, PageTransitions, PencilTrail, RevealObserver, ScrollEdge, UpButton, type NavId } from './v5-home';

export function SectionTitle({
  title,
  subtitle,
  as: Tag = 'h2',
  id,
  typed = true,
}: {
  title: string;
  subtitle: string;
  as?: 'h1' | 'h2';
  id?: string;
  /** Split into letters for the typing entrance (page titles and Short note). */
  typed?: boolean;
}) {
  return (
    <div className="v5-ttl">
      <Tag className="v5-h" id={id}>{typed ? <TypeText text={title} /> : title}</Tag>
      <p className="v5-sub">{typed ? <TypeText text={subtitle} from={typeLength(title)} /> : subtitle}</p>
    </div>
  );
}

/* Short text block with a title, used for "Where I’m at" and "What else...". */
export function NoteSection({ id, title, subtitle, text }: { id: string; title: string; subtitle: string; text: string[] }) {
  return (
    <section id={id} className="v5-about" aria-labelledby={`${id}-title`}>
      <SectionTitle title={title} subtitle={subtitle} id={`${id}-title`} />
      {/* The body types in too, faster than titles, one paragraph after the other. */}
      <div className="v5-about-text">
        {text.map((t, i) => (
          <p key={t}>
            <TypeText text={t} from={text.slice(0, i).reduce((n, x) => n + typeLength(x), 0)} />
          </p>
        ))}
      </div>
    </section>
  );
}

/* Preloader (Figma 945:18517) and page transitions. A white sheet with a grey frame and the page
   title in the middle. The title is the page's own h1, lifted above the sheet to the centre of
   the screen; when the sheet opens it slides down into its place. On the first page of a visit
   the title types in letter by letter; after a click the closing curtain has already typed it
   (see PageTransitions), so the new page starts with it in place. The inline script picks the
   mode before paint and starts the CSS timeline only once the fonts are ready. The curtain's
   own text is a fallback for when the title is off screen (a link to #work, a restored scroll). */
const PRELOAD_SCRIPT = `(function(){var d=document.documentElement,k='v5-seen';try{d.dataset.v5Load=sessionStorage.getItem(k)?'page':'intro';sessionStorage.setItem(k,'1')}catch(e){d.dataset.v5Load='intro'}
window.__v5Lift=function(){var t=document.querySelector('.v5-hero .v5-ttl,.v5-case-head .v5-ttl');if(!t||location.hash||window.scrollY>0){delete d.dataset.v5Lift;return}t.style.animation='none';var r=t.getBoundingClientRect();t.style.animation='';d.style.setProperty('--lift-y',Math.round(innerHeight/2-(r.top+r.height/2))+'px');d.dataset.v5Lift=''};
var done=0;function go(){if(done)return;done=1;requestAnimationFrame(function(){window.__v5Lift();requestAnimationFrame(function(){window.__v5GoAt=performance.now();d.dataset.v5Go=''})})}
setTimeout(go,1200);try{Promise.all([document.fonts.load('400 28px "Libre Baskerville"'),document.fonts.load('400 16px Geist')]).then(go,go)}catch(e){go()}})()`;
/* Runs right after the page markup is parsed, so the title is lifted before the first paint. */
const LIFT_SCRIPT = `window.__v5Lift&&window.__v5Lift()`;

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
export function V5Shell({
  current,
  path,
  children,
  footer = true,
}: {
  current: NavId;
  path: string;
  children: ReactNode;
  /** The chat page fills the screen and has no footer. */
  footer?: boolean;
}) {
  return (
    <div className={footer ? 'v5' : 'v5 v5-no-footer'}>
      {/* React hoists these into <head>. */}
      <link rel="preload" href="/assets/libre-baskerville-400-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="preload" href="/assets/geist-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      <Preloader path={path} />
      <PageTransitions />
      <ScrollEdge />
      <LogoTone />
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
      <script dangerouslySetInnerHTML={{ __html: LIFT_SCRIPT }} />
      {current === 'case' ? <UpButton /> : null}
      {footer ? (
      <footer className="v5-footer">
        <div className="v5-social">
          {home.social.map((s) => (
            <a
              key={s.label}
              className="v5-button-grey"
              href={s.href}
              {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <TypeText text={s.label} />
            </a>
          ))}
        </div>
        <p className="v5-footer-name">{home.footer}</p>
      </footer>
      ) : null}
    </div>
  );
}
