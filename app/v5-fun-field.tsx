'use client';
import { Children, useLayoutEffect, useRef, type ReactNode } from 'react';

/* Fun page, third tab: an endless field of cards that fills the screen and moves in any
   direction (drag with a throw, wheel or trackpad, arrow keys). There is one set of cards:
   each one that leaves the screen comes back on the other side. Plain HTML and transforms;
   frames stop when nothing moves. */
const COLS = 4;
const CELL_W = 480;
const CELL_H = 460;
const CARD_W = 300;
const CARD_H = 330;
/* The field draws back a little while it is dragged. */
const DRAG_SCALE = 0.94;
/* A press that moves less than this is still a click on the card. */
const DRAG_START = 6;
const KEY_STEP = 160;
/* The map at the bottom (Figma 990:36538) stands for one full set of cards. */
const MAP_W = 160;
const MAP_H = 100;
const VIEW_W = 60;
const VIEW_H = 40;
/* Small fixed shifts, so the field doesn't read as a strict grid. */
const SHIFT_X = [0, 34, -30, 18, -36, 26, -12];
const SHIFT_Y = [0, -18, 22, 10, -24];

const mod = (n: number, m: number) => ((n % m) + m) % m;

/* Places next to place i in a field of n cards, across the wrapped edges too. Odd columns sit
   half a cell lower, so their side neighbours are one row on. */
export function fieldNeighbours(i: number, n: number) {
  const rows = Math.ceil(n / COLS);
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const side = col % 2 ? 1 : -1;
  return [
    [col, row - 1],
    [col, row + 1],
    [col - 1, row],
    [col + 1, row],
    [col - 1, row + side],
    [col + 1, row + side],
  ].map(([c, r]) => mod(r, rows) * COLS + mod(c, COLS));
}

/* Places on screen when the field opens, as fractions of the screen (card centres). */
const OPENING: Array<[place: number, x: number, y: number]> = [
  [COLS + 1, 0.5, 0.42],
  [COLS, 0.1, 0.2],
  [COLS + 2, 0.8, 0.15],
  [2 * COLS, 0.17, 0.7],
  [2 * COLS + 2, 0.83, 0.68],
  [2 * COLS + 1, 0.43, 0.95],
];
const OPENING_NARROW: typeof OPENING = [
  [COLS + 1, 0.5, 0.45],
  [2 * COLS + 1, 0.4, 0.85],
];

/** Swaps the cards that are on screen now into the opening places nearest to them, so they travel
    into the field instead of being replaced. `at` gives a card's centre in the same fractions. */
export function openWith<T>(cards: T[], at: (card: T) => { x: number; y: number } | null, narrow: boolean) {
  const out = [...cards];
  const pairs = cards.flatMap((card) => {
    const c = at(card);
    return c ? (narrow ? OPENING_NARROW : OPENING).map(([place, x, y]) => ({ card, place, d: Math.hypot(c.x - x, c.y - y) })) : [];
  });
  const cardsDone = new Set<T>();
  const placesDone = new Set<number>();
  for (const { card, place } of pairs.sort((a, b) => a.d - b.d)) {
    if (cardsDone.has(card) || placesDone.has(place) || place >= out.length) continue;
    cardsDone.add(card);
    placesDone.add(place);
    const i = out.indexOf(card);
    [out[i], out[place]] = [out[place], out[i]];
  }
  return out;
}

export function FunField({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const cards = Children.toArray(children);

  // Both in the layout phase: FunGallery then measures the tabs and the cards in their places.
  useLayoutEffect(() => {
    const page = document.documentElement;
    page.classList.add('v5-field-open');
    return () => page.classList.remove('v5-field-open');
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    const field = layer.current;
    if (!el || !field) return;
    const items = Array.from(field.children) as HTMLElement[];
    const rows = Math.ceil(items.length / COLS);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let unit = 1; // size of the whole field, so one set of cards always covers the screen
    let vw = 0;
    let vh = 0;
    const pos = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    const start = { x: 0, y: 0 }; // where the field opens: the middle of the map
    let scale = 1;
    let scaleGoal = 1;
    let raf = 0;
    let last = 0;

    const home = (i: number) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      return {
        x: (col * CELL_W + SHIFT_X[i % SHIFT_X.length]) * unit,
        y: (row * CELL_H + (col % 2 ? CELL_H / 2 : 0) + SHIFT_Y[i % SHIFT_Y.length]) * unit,
      };
    };

    const draw = () => {
      const w = COLS * CELL_W * unit;
      const h = rows * CELL_H * unit;
      // Cards wrap just past the left and top edges, with room for the drawn-back view.
      const left = CARD_W * unit + vw * 0.035;
      const top = CARD_H * unit + vh * 0.035;
      items.forEach((item, i) => {
        const at = home(i);
        const x = mod(at.x + pos.x + left, w) - left;
        const y = mod(at.y + pos.y + top, h) - top;
        item.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });
      field.style.transform = scale === 1 ? '' : `scale(${scale.toFixed(4)})`;
      // The frame leaves the map on one side and comes back on the other, like the cards.
      if (view.current) {
        const x = mod((MAP_W - VIEW_W) / 2 - ((pos.x - start.x) / w) * MAP_W, MAP_W);
        const y = mod((MAP_H - VIEW_H) / 2 - ((pos.y - start.y) / h) * MAP_H, MAP_H);
        view.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      const k = reduce ? 1 : 1 - Math.exp(-dt / 110);
      const ks = reduce ? 1 : 1 - Math.exp(-dt / 140);
      pos.x += (goal.x - pos.x) * k;
      pos.y += (goal.y - pos.y) * k;
      scale += (scaleGoal - scale) * ks;
      const still = Math.hypot(goal.x - pos.x, goal.y - pos.y) < 0.1 && Math.abs(scaleGoal - scale) < 0.0005;
      if (still) {
        pos.x = goal.x;
        pos.y = goal.y;
        scale = scaleGoal;
      }
      draw();
      raf = still ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const move = (dx: number, dy: number) => {
      goal.x += dx;
      goal.y += dy;
      wake();
    };

    const measure = () => {
      const before = unit;
      vw = el.clientWidth;
      vh = el.clientHeight;
      unit = Math.max(vw <= 760 ? 0.75 : 1, vw / 1500, vh / 1500);
      el.style.setProperty('--field-unit', String(unit));
      for (const p of [pos, goal, start]) {
        p.x *= unit / before;
        p.y *= unit / before;
      }
      draw();
    };
    measure();
    // Open with the second card of the second row near the middle of the screen, a little
    // high so the caption above it stays clear of the tabs.
    const first = home(COLS + 1);
    pos.x = goal.x = start.x = (vw - CARD_W * unit) / 2 - first.x;
    pos.y = goal.y = start.y = (vh - 250 * unit) / 2 - 50 * unit - first.y;
    draw();

    let pointer = -1;
    let dragging = false;
    let dragged = false;
    let from = { x: 0, y: 0 };
    let trail: Array<{ x: number; y: number; t: number }> = [];

    const down = (e: PointerEvent) => {
      if (pointer !== -1 || e.button !== 0) return;
      pointer = e.pointerId;
      dragged = false;
      from = { x: e.clientX, y: e.clientY };
      trail = [{ ...from, t: e.timeStamp }];
      // A press catches a field that is still gliding.
      goal.x = pos.x;
      goal.y = pos.y;
    };
    const drag = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      if (!dragging) {
        if (Math.hypot(e.clientX - from.x, e.clientY - from.y) < DRAG_START) return;
        dragging = true;
        dragged = true;
        el.setPointerCapture(pointer);
        el.dataset.dragging = '';
        if (!reduce) scaleGoal = DRAG_SCALE;
      }
      move((e.clientX - from.x) / scale, (e.clientY - from.y) / scale);
      from = { x: e.clientX, y: e.clientY };
      trail.push({ ...from, t: e.timeStamp });
      while (trail.length > 2 && e.timeStamp - trail[0].t > 90) trail.shift();
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = -1;
      if (!dragging) return;
      dragging = false;
      delete el.dataset.dragging;
      scaleGoal = 1;
      const a = trail[0];
      const ms = e.timeStamp - a.t;
      // Throw: carry on by the last 90 ms of speed, unless the hand had stopped.
      const thrown = !reduce && e.type === 'pointerup' && ms > 0 && e.timeStamp - trail[trail.length - 1].t < 50;
      if (thrown) move(((from.x - a.x) / ms) * 260, ((from.y - a.y) / ms) * 260);
      else wake();
    };
    const click = (e: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    };
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // browser zoom
      e.preventDefault();
      const step = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? vh : 1;
      move(-e.deltaX * step, -e.deltaY * step);
    };
    const key = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const dir = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (!dir || (e.target as HTMLElement).closest?.('input, textarea, [role="dialog"]')) return;
      e.preventDefault();
      move(dir[0] * KEY_STEP, dir[1] * KEY_STEP);
    };
    // Tabbing to a card brings it to the middle.
    const focus = (e: FocusEvent) => {
      const link = e.target as HTMLElement;
      if (!link.matches(':focus-visible')) return;
      el.scrollTo(0, 0);
      const r = link.getBoundingClientRect();
      goal.x = pos.x;
      goal.y = pos.y;
      move(vw / 2 - (r.left + r.width / 2), vh / 2 - (r.top + r.height / 2));
    };
    // The map: drag it to move the view, or press a spot to go there.
    const chart = map.current;
    let mapPointer = -1;
    let mapMoved = false;
    let mapFrom = { x: 0, y: 0 };
    const moveByMap = (dx: number, dy: number) =>
      move((-dx / MAP_W) * COLS * CELL_W * unit, (-dy / MAP_H) * rows * CELL_H * unit);
    const mapDown = (e: PointerEvent) => {
      e.stopPropagation(); // not a drag of the field
      if (mapPointer !== -1 || e.button !== 0 || !chart) return;
      mapPointer = e.pointerId;
      mapMoved = false;
      mapFrom = { x: e.clientX, y: e.clientY };
      chart.setPointerCapture(mapPointer);
      goal.x = pos.x;
      goal.y = pos.y;
    };
    const mapDrag = (e: PointerEvent) => {
      if (e.pointerId !== mapPointer) return;
      const dx = e.clientX - mapFrom.x;
      const dy = e.clientY - mapFrom.y;
      if (!mapMoved && Math.hypot(dx, dy) < 3) return;
      mapMoved = true;
      mapFrom = { x: e.clientX, y: e.clientY };
      moveByMap(dx, dy);
    };
    const mapUp = (e: PointerEvent) => {
      if (e.pointerId !== mapPointer) return;
      mapPointer = -1;
      if (mapMoved || e.type !== 'pointerup' || !chart) return;
      const r = chart.getBoundingClientRect();
      const w = COLS * CELL_W * unit;
      const h = rows * CELL_H * unit;
      // From the frame's middle to the pressed spot, the shorter way round.
      const short = (d: number, size: number) => mod(d + size / 2, size) - size / 2;
      moveByMap(
        short(e.clientX - r.left - MAP_W / 2 + ((pos.x - start.x) / w) * MAP_W, MAP_W),
        short(e.clientY - r.top - MAP_H / 2 + ((pos.y - start.y) / h) * MAP_H, MAP_H),
      );
    };
    const noNativeDrag = (e: DragEvent) => e.preventDefault();

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', drag);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', click, true);
    el.addEventListener('dragstart', noNativeDrag);
    el.addEventListener('wheel', wheel, { passive: false });
    el.addEventListener('focusin', focus);
    chart?.addEventListener('pointerdown', mapDown);
    chart?.addEventListener('pointermove', mapDrag);
    chart?.addEventListener('pointerup', mapUp);
    chart?.addEventListener('pointercancel', mapUp);
    addEventListener('keydown', key);
    addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', drag);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('click', click, true);
      el.removeEventListener('dragstart', noNativeDrag);
      el.removeEventListener('wheel', wheel);
      el.removeEventListener('focusin', focus);
      chart?.removeEventListener('pointerdown', mapDown);
      chart?.removeEventListener('pointermove', mapDrag);
      chart?.removeEventListener('pointerup', mapUp);
      chart?.removeEventListener('pointercancel', mapUp);
      removeEventListener('keydown', key);
      removeEventListener('resize', measure);
    };
  }, [cards.length]);

  return (
    <section ref={root} id="fun-grid" className="v5-field" aria-label="Side work, infinite gallery">
      <div ref={layer} className="v5-field-layer">
        {cards.map((card, i) => (
          <div key={i} className="v5-field-card">
            {card}
          </div>
        ))}
      </div>
      {/* Where the screen is in the set. The arrow keys do the same job, so it stays out of the reading order. */}
      <div ref={map} className="v5-field-map" aria-hidden="true">
        <span className="v5-field-map-corners">
          <i />
          <i />
          <i />
          <i />
        </span>
        <div ref={view} className="v5-field-map-view">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  );
}
