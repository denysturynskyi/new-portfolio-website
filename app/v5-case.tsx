import { TypeText, typeLength } from './v5-type';
import type { ReactNode } from 'react';
import { HoverIcon, type HoverIconName } from './hover-icon';
import { works } from './v5-content';
import { CaseHeroImage } from './v5-hero-image';
import { CaseNavLabel } from './v5-home';
import { SectionTitle } from './v5-shell';

/* Building blocks for V5 case pages (Figma "Case Active Lens AI" 936:689). */

export type CaseLink = { id: string; label: string; logo: string; href?: string; logoBg?: 'grey' };

/* All cases in the case logo bar, in Denys's order (2026-12-28), same as `works`. */
export const CASE_LINKS: CaseLink[] = [
  { id: 'active-lens', label: 'Active Lens AI', logo: '/assets/v5/case-logo-active-lens.svg', href: '/work/active-lens' },
  { id: 'fairo', label: 'Fairo', logo: '/assets/v5/case-logo-raiffeisen.svg', href: '/work/fairo' },
  { id: 'retireus', label: 'RetireUS', logo: '/assets/v5/case-logo-retireus.svg', href: '/work/retireus' },
  { id: 'genfeed', label: 'genFEED', logo: '/assets/v5/case-logo-genfeed.png', href: '/work/genfeed' },
  { id: 'cryptobiz', label: 'CryptoBiz', logo: '/assets/v5/logo-cryptobiz.svg', href: '/work/cryptobiz' },
  { id: 'viber', label: 'Coming soon', logo: '/assets/v5/case-logo-viber.svg' },
];

/* Other cases as logo buttons; the current one is highlighted, the name shows on hover. */
export function CaseNav({ cases, current }: { cases: CaseLink[]; current: string }) {
  return (
    <nav className="v5-case-nav" aria-label="Cases">
      <span className="v5-case-nav-sep" aria-hidden="true" />
      {cases.map((c) => {
        const inner = (
          <>
            <img src={c.logo} alt="" width={24} height={24} />
          </>
        );
        const active = c.id === current;
        return c.href && !active ? (
          <a key={c.id} className="v5-case-nav-item" href={c.href} aria-label={c.label}>
            {inner}
          </a>
        ) : (
          <span
            key={c.id}
            className="v5-case-nav-item"
            aria-current={active ? 'page' : undefined}
            aria-label={c.label}
            role="img"
          >
            {inner}
          </span>
        );
      })}
      <span className="v5-case-nav-sep" aria-hidden="true" />
      <CaseNavLabel />
    </nav>
  );
}

export function CaseHero({
  title,
  subtitle,
  liveUrl,
  work,
  nav,
}: {
  title: string;
  subtitle: string;
  liveUrl?: string;
  /** Id of the case in `works` (v5-content.ts): the first visual is made of its cover. */
  work: string;
  nav: ReactNode;
}) {
  return (
    <section className="v5-case-hero" aria-labelledby="v5-case-title">
      <div className="v5-case-bar">
        <a className="v5-small-button v5-case-back" href="/#work">
          <span className="v5-arrow-xs" aria-hidden="true">
            <HoverIcon name="reply" trigger=".v5-case-back" className="v5-xs-icon" />
          </span>
          <span>
            <TypeText text="Back" />
          </span>
        </a>
        {nav}
        {liveUrl ? (
          <a className="v5-small-button v5-case-live" href={liveUrl} target="_blank" rel="noopener noreferrer">
            <span>
              <TypeText text="View live" />
            </span>
            <span className="v5-arrow-xs" aria-hidden="true">
              <HoverIcon name="forward" trigger=".v5-case-live" className="v5-xs-icon" />
            </span>
          </a>
        ) : (
          <span />
        )}
      </div>
      <div className="v5-case-head">
        <div className="v5-ttl">
          <h1 className="v5-h" id="v5-case-title"><TypeText text={title} /></h1>
          <p className="v5-sub"><TypeText text={subtitle} from={typeLength(title)} /></p>
        </div>
        <a className="v5-arrow-button" href="#case-content" aria-label="Scroll to the case">
          <HoverIcon name="arrow-down" trigger=".v5-arrow-button" className="v5-arrow-icon" />
        </a>
      </div>
      <CaseHeroImage work={works.find((w) => w.id === work)!} />
    </section>
  );
}

export function CaseText({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="v5-case-text">
      {title && <h2 className="v5-case-h2"><TypeText text={title} /></h2>}
      <div className="v5-case-body">{children}</div>
    </div>
  );
}

export function CaseCards({ items, columns = 2 }: { items: Array<[string, string]>; columns?: 2 | 3 }) {
  return (
    <div className="v5-case-cards" data-columns={columns}>
      {items.map(([title, text]) => (
        <div key={title} className="v5-case-card">
          <p className="v5-case-card-title">{title}</p>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export function CaseImage({ src, alt = '' }: { src: string; alt?: string }) {
  return (
    <div className="v5-case-image">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

/* Small cards with a picture on top, two in a row (one on phones). */
export function CaseImageCards({ items }: { items: Array<{ title: string; text: string; src: string; alt: string }> }) {
  return (
    <div className="v5-case-cards v5-case-image-cards">
      {items.map((c) => (
        <div key={c.title} className="v5-case-card">
          <CaseImage src={c.src} alt={c.alt} />
          <p className="v5-case-card-title">{c.title}</p>
          <p>{c.text}</p>
        </div>
      ))}
    </div>
  );
}

function FlowArrow({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" width={16} height={16} fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M2 8h12M9.5 3.5 14 8l-4.5 4.5" />
    </svg>
  );
}

/* Steps joined by arrows: rows of three, one under another on phones. As wide as the text. */
export function CaseFlow({ steps }: { steps: Array<[title: string, text?: string]> }) {
  return (
    <ol className="v5-case-flow">
      {steps.map(([title, text], i) => (
        <li key={title}>
          <p className="v5-case-card-title">{title}</p>
          {text && <p>{text}</p>}
          {i < steps.length - 1 && <FlowArrow className="v5-case-flow-arrow" />}
          {i % 3 === 2 && i < steps.length - 1 && (
            <span className="v5-case-flow-turn" aria-hidden="true">
              <FlowArrow className="v5-case-flow-turn-arrow" />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function CaseList({ items }: { items: string[] }) {
  return (
    <ul className="v5-case-list">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

/* ---------- Chapters (Active Lens): the title and a short text stay on the left while the screens pass. ---------- */

export function CaseSplit({ head, text, children }: { head?: ReactNode; text?: ReactNode; children: ReactNode }) {
  return (
    <div className="v5-split">
      <div className="v5-split-text">
        {head}
        {text ? <div className="v5-case-body">{text}</div> : null}
      </div>
      <div className="v5-split-media">{children}</div>
    </div>
  );
}

export function CaseChapter({
  id,
  title,
  subtitle,
  text,
  children,
  more,
}: {
  id: string;
  title: string;
  subtitle: string;
  text?: ReactNode;
  children: ReactNode;
  /** More CaseSplit rows under the first one. */
  more?: ReactNode;
}) {
  return (
    <section id={id} className="v5-chapter" aria-labelledby={`${id}-title`}>
      <CaseSplit head={<SectionTitle title={title} subtitle={subtitle} id={`${id}-title`} />} text={text}>
        {children}
      </CaseSplit>
      {more}
    </section>
  );
}

/* Label and value in columns. */
export function CaseFacts({ items }: { items: Array<[string, string]> }) {
  return (
    <dl className="v5-facts">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* Results on a grey plate like the case hero, everything centred. */
export function CaseOutcome({
  id,
  title,
  subtitle,
  items,
}: {
  id: string;
  title: string;
  subtitle: string;
  items: Array<{ icon: HoverIconName; title: string; text: string }>;
}) {
  return (
    <section id={id} className="v5-outcome" aria-labelledby={`${id}-title`}>
      <SectionTitle title={title} subtitle={subtitle} id={`${id}-title`} />
      <ul className="v5-outcome-list">
        {items.map((item, i) => (
          <li key={item.title} className="v5-outcome-item">
            <HoverIcon name={item.icon} trigger=".v5-outcome-item" className="v5-outcome-icon" onView={500 + i * 250} />
            <div className="v5-step-text">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* A screen on a grey plate. Whole screens keep a readable size on phones: the plate scrolls sideways. */
export function CaseShot({
  src,
  alt,
  width,
  height,
  kind = 'screen',
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** screen: app window on a plate; plate: the picture already has its plate; doc: the same with small text, larger on phones; detail: a close-up. */
  kind?: 'screen' | 'plate' | 'doc' | 'detail';
}) {
  return (
    <div className="v5-shot" data-kind={kind}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </div>
  );
}
