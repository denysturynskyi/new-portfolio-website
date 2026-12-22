import type { Metadata } from 'next';
import { fun } from '../v5-content';
import { FunParallax, FunTileCard, ScrollDownButton } from '../v5-home';
import { NoteSection, SectionTitle, V5Shell } from '../v5-shell';

export const metadata: Metadata = {
  title: 'Fun — Denys Turynskyi',
};

export default function FunPage() {
  return (
    <V5Shell current="fun" path="/fun">
      <section className="v5-hero" aria-labelledby="v5-fun-h">
        <SectionTitle title={fun.title} subtitle={fun.subtitle} as="h1" id="v5-fun-h" />
        <ScrollDownButton target="fun-grid" label="Scroll to pictures" />
      </section>
      <section id="fun-grid" className="v5-fun" aria-label="Side work">
        {fun.columns.map((col, i) => (
          <div key={i} className="v5-fun-col">
            {col.map((tile) => (
              <FunTileCard key={tile.id} tile={tile} />
            ))}
          </div>
        ))}
      </section>
      <FunParallax target="fun-grid" />
      <NoteSection id="note" {...fun.note} />
    </V5Shell>
  );
}
