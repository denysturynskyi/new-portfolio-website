import type { Metadata } from 'next';
import { fun } from '../v5-content';
import { FunGallery, ScrollDownButton } from '../v5-home';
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
      <FunGallery tiles={fun.tiles} columnStarts={fun.columnStarts} />
      <NoteSection id="note" {...fun.note} />
    </V5Shell>
  );
}
