import type { Metadata } from 'next';
import { about } from '../v5-content';
import { ExperienceList, ScrollDownButton } from '../v5-home';
import { NoteSection, SectionTitle, V5Shell } from '../v5-shell';

export const metadata: Metadata = {
  title: 'About — Denys Turynskyi',
};

function LogoSet({ copy }: { copy?: boolean }) {
  return (
    <ul className="v5-logos-set" aria-label={copy ? undefined : 'Clients'} aria-hidden={copy || undefined}>
      {about.logos.map((l) => (
        <li
          key={l.name}
          className="v5-logo-mark"
          role={copy ? undefined : 'img'}
          aria-label={copy ? undefined : l.name}
          style={{ width: l.width, WebkitMaskPosition: `${-l.x}px 0`, maskPosition: `${-l.x}px 0` }}
        />
      ))}
    </ul>
  );
}

export default function AboutPage() {
  const { stack } = about;
  return (
    <V5Shell current="about" path="/about">
      <section className="v5-hero" aria-labelledby="v5-about-h">
        <SectionTitle title={about.title} subtitle={about.subtitle} as="h1" id="v5-about-h" />
        <ScrollDownButton target="experience" label="Scroll to experience" />
      </section>
      {/* Client logos drift past in a window with soft edges (Figma 945:19071). */}
      <div className="v5-logos">
        <div className="v5-logos-track">
          <LogoSet />
          <LogoSet copy />
        </div>
      </div>
      <section id="experience" className="v5-experience" aria-label="Experience">
        <ExperienceList items={about.experience} />
      </section>
      <section id="stack" className="v5-about v5-stack" aria-labelledby="stack-title">
        <SectionTitle title={stack.title} subtitle={stack.subtitle} id="stack-title" />
        <div className="v5-stack-list">
          {stack.groups.map((g) => (
            <div key={g.label} className="v5-stack-card">
              <h3 className="v5-stack-label">{g.label}</h3>
              <ul className="v5-stack-tools">
                {g.tools.map((t) => (
                  <li key={t.name}>
                    <img src={`/assets/v5/stack/${t.icon}.svg`} alt="" width={20} height={20} />
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <NoteSection id="note" {...about.note} />
    </V5Shell>
  );
}
