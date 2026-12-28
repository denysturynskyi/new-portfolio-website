import { home } from './v5-content';
import { ScrollDownButton, Showreel, WorkGrid } from './v5-home';
import { NoteSection, SectionTitle, V5Shell } from './v5-shell';

export default function Home() {
  return (
    <V5Shell current="work" path="/">
      <section className="v5-hero" aria-labelledby="v5-name">
        <SectionTitle title={home.name} subtitle={home.role} as="h1" id="v5-name" />
        <ScrollDownButton target="work" label="Scroll to cases" />
      </section>
      <Showreel />
      <section id="work" className="v5-work" aria-labelledby="v5-work-title">
        <div className="v5-work-top">
          <SectionTitle title={home.work.title} subtitle={home.work.subtitle} id="v5-work-title" />
        </div>
        <WorkGrid />
      </section>
      <NoteSection id="about" title={home.about.title} subtitle={home.about.subtitle} text={home.about.text} />
    </V5Shell>
  );
}
