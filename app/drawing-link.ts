/* A drawing packed into a link. Web3Forms carries pictures only on paid plans, so the email gets
   a link to /drawing and the strokes travel in its hash (which browsers never send to a server).
   Points are half-pixel steps from the last one plus the line width, about three characters each. */
export type Pt = { x: number; y: number; w: number };

export const PAD_W = 300;
export const PAD_H = 179;

const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
/* Long links stop being clickable in some mail apps, so big drawings are packed more loosely. */
const MAX_LENGTH = 3000;

/* A signed number as base64 digits: five bits each, the sixth says that more follow. */
function put(n: number) {
  let v = n < 0 ? -n * 2 - 1 : n * 2;
  let out = '';
  do {
    out += DIGITS[(v & 31) | (v > 31 ? 32 : 0)];
    v >>= 5;
  } while (v);
  return out;
}

function pack(strokes: Pt[][], gap: number) {
  return strokes
    .map((stroke) => {
      let px = 0;
      let py = 0;
      let kept: Pt | null = null;
      let out = '';
      stroke.forEach((p, i) => {
        if (kept && i < stroke.length - 1 && Math.hypot(p.x - kept.x, p.y - kept.y) < gap) return;
        kept = p;
        const x = Math.round(p.x * 2);
        const y = Math.round(p.y * 2);
        out += put(x - px) + put(y - py) + DIGITS[Math.min(63, Math.max(0, Math.round(p.w * 8)))];
        px = x;
        py = y;
      });
      return out;
    })
    .join('.');
}

export function packDrawing(strokes: Pt[][]) {
  let gap = 2.5;
  let out = pack(strokes, gap);
  while (out.length > MAX_LENGTH && gap < 40) {
    gap *= 1.3;
    out = pack(strokes, gap);
  }
  return out;
}

/** Null when the text is not a drawing (a cut or edited link). */
export function unpackDrawing(text: string): Pt[][] | null {
  if (!text || text.length > 20000 || !/^[\w.-]+$/.test(text)) return null;
  const strokes: Pt[][] = [];
  for (const part of text.split('.')) {
    let at = 0;
    const take = () => {
      let v = 0;
      for (let shift = 0; shift <= 15; shift += 5) {
        const d = DIGITS.indexOf(part[at++] ?? '');
        if (d < 0) return null;
        v |= (d & 31) << shift;
        if (d < 32) return v & 1 ? -(v + 1) / 2 : v / 2;
      }
      return null;
    };
    const stroke: Pt[] = [];
    let x = 0;
    let y = 0;
    while (at < part.length) {
      const dx = take();
      const dy = take();
      const w = DIGITS.indexOf(part[at++] ?? '');
      if (dx === null || dy === null || w < 0) return null;
      x += dx;
      y += dy;
      stroke.push({ x: x / 2, y: y / 2, w: w / 8 });
    }
    if (stroke.length) strokes.push(stroke);
  }
  return strokes.length ? strokes : null;
}
