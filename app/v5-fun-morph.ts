/* Fun page: the same cards fly from one view to the next. `snapshot` reads where they are before
   the switch, `morph` plays them from there once the new view is laid out. Transform and opacity
   only. Interrupting it is fine: the next snapshot reads the cards mid-flight. */
type Shot = { left: number; top: number; width: number; height: number; opacity: number; zoom: number; shift: number };
export type FunSnapshot = Map<string, Shot>;

const MOVE_MS = 720;
const MOVE = 'cubic-bezier(0.32, 0.72, 0, 1)';
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

const tiles = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLElement>('[data-tile]'));
const seen = (r: { left: number; top: number; right: number; bottom: number }) =>
  r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight;

function picture(tile: HTMLElement) {
  const img = tile.querySelector('img')!;
  const m = new DOMMatrix(getComputedStyle(img).transform);
  return { img, zoom: m.a, shift: m.f };
}

/** The cards on screen now. */
export function snapshot(root: HTMLElement): FunSnapshot {
  const map: FunSnapshot = new Map();
  for (const tile of tiles(root)) {
    const r = tile.getBoundingClientRect();
    if (!seen(r)) continue;
    const { zoom, shift } = picture(tile);
    map.set(tile.dataset.tile!, {
      left: r.left,
      top: r.top,
      width: r.width,
      height: r.height,
      opacity: Number(getComputedStyle(tile).opacity),
      zoom,
      shift: shift / tile.offsetWidth,
    });
  }
  return map;
}

export function morph(root: HTMLElement, before: FunSnapshot) {
  const now = tiles(root)
    .map((tile) => ({ tile, r: tile.getBoundingClientRect(), from: before.get(tile.dataset.tile!) }))
    .filter(({ r, from }) => from || seen(r));
  // Read everything first, then animate.
  const plans = now
    .map((p) => ({ ...p, stays: seen(p.r), pic: picture(p.tile) }))
    .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
  let order = 0;
  for (const { tile, r, from, stays, pic } of plans) {
    if (!from) {
      // New on screen: rises in while the others travel.
      tile.animate(
        [
          { opacity: 0, transform: 'translateY(28px) scale(0.97)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 560, delay: 140 + order++ * 25, easing: EASE_OUT, fill: 'backwards' },
      );
      continue;
    }
    const k = from.width / r.width;
    const dx = from.left - r.left;
    const dy = from.top - r.top;
    if (!stays) {
      // Has no place on the new screen: fades where it was.
      const inset = (from.width * 0.04) / 2;
      tile.animate(
        [
          { transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${k})`, opacity: from.opacity },
          { transformOrigin: '0 0', transform: `translate(${dx + inset}px, ${dy + inset}px) scale(${k * 0.96})`, opacity: 0 },
        ],
        { duration: 280, easing: EASE_OUT },
      );
      continue;
    }
    const timing = { duration: MOVE_MS, delay: order++ * 14, easing: MOVE, fill: 'backwards' as const };
    tile.animate(
      [
        { transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${k})`, opacity: from.opacity },
        { transformOrigin: '0 0', transform: 'none', opacity: 1 },
      ],
      timing,
    );
    // The column views crop the picture a little for the scroll motion; ease between the crops.
    pic.img.animate(
      [
        { transform: `translate(0, ${from.shift * tile.offsetWidth}px) scale(${from.zoom})` },
        { transform: `translate(0, ${pic.shift}px) scale(${pic.zoom})` },
      ],
      timing,
    );
  }
}
