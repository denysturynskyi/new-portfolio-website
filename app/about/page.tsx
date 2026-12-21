import type { Metadata } from 'next';
import { about } from '../v5-content';
import { ExperienceRow, ScrollDownButton } from '../v5-home';
import { NoteSection, SectionTitle, V5Shell } from '../v5-shell';

export const metadata: Metadata = {
  title: 'About — Denys Turynskyi',
};

export default function AboutPage() {
  return (
    <V5Shell current="about" path="/about">
      <section className="v5-hero" aria-labelledby="v5-about-h">
        <SectionTitle title={about.title} subtitle={about.subtitle} as="h1" id="v5-about-h" />
        <ScrollDownButton target="experience" label="Scroll to experience" />
      </section>
      <ul className="v5-logos" aria-label="Clients">
        {about.logos.map((l) => (
          <li
            key={l.name}
            className="v5-logo-mark"
            role="img"
            aria-label={l.name}
            style={{ width: l.width, WebkitMaskPosition: `${-l.x}px 0`, maskPosition: `${-l.x}px 0` }}
          />
        ))}
      </ul>
      <section id="experience" className="v5-experience" aria-label="Experience">
        <ul className="v5-exp-list">
          {about.experience.map((item) => (
            <ExperienceRow key={item.id} item={item} />
          ))}
        </ul>
      </section>
      <NoteSection id="note" {...about.note} />
    </V5Shell>
  );
}
