import './v5.css';
import { home } from './v5-content';
import {
  ContactButton,
  Grain,
  PencilTrail,
  HeaderNav,
  ScrollDownButton,
  ScrollEdge,
  Showreel,
  WorkGrid,
} from './v5-home';

function SectionTitle({ title, subtitle, as: Tag = 'h2', id }: { title: string; subtitle: string; as?: 'h1' | 'h2'; id?: string }) {
  return (
    <div className="v5-ttl">
      <Tag className="v5-h" id={id}>{title}</Tag>
      <p className="v5-sub">{subtitle}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="v5">
      <ScrollEdge />
      <PencilTrail />
      <Grain />
      <header className="v5-header">
        <a className="v5-logo" href="#top">{home.name}</a>
        <HeaderNav />
        <div className="v5-header-end">
          <ContactButton />
        </div>
      </header>
      <main id="top">
        <section className="v5-hero" aria-labelledby="v5-name">
          <SectionTitle title={home.name} subtitle={home.role} as="h1" id="v5-name" />
          <ScrollDownButton />
        </section>
        <Showreel />
        <section id="work" className="v5-work" aria-labelledby="v5-work-title">
          <div className="v5-work-top">
            <SectionTitle title={home.work.title} subtitle={home.work.subtitle} id="v5-work-title" />
          </div>
          <WorkGrid />
        </section>
        <section id="about" className="v5-about" aria-labelledby="v5-about-title">
          <SectionTitle title={home.about.title} subtitle={home.about.subtitle} id="v5-about-title" />
          <div className="v5-about-text">
            {home.about.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>
      </main>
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
