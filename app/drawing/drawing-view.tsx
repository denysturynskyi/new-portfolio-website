'use client';
import { useEffect, useState } from 'react';
import { unpackDrawing, type Pt } from '../drawing-link';
import { Ink } from '../signature-pad';

export function DrawingView() {
  // undefined until the hash is read, null when it holds no drawing.
  const [strokes, setStrokes] = useState<Pt[][] | null | undefined>(undefined);
  useEffect(() => {
    const read = () => setStrokes(unpackDrawing(location.hash.slice(1)));
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);
  return (
    <main className="v5 v5-drawing">
      <div className="v5-drawing-card">
        {strokes && <Ink strokes={strokes} label="Drawing from a visitor" />}
        {strokes === null && <p>There is no drawing in this link.</p>}
      </div>
    </main>
  );
}
