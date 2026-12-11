'use client';
import { useEffect, useRef, useState } from 'react';

/*
 * Homepage cat. Light theme: it sits. Dark theme: it lies down and sleeps.
 * When the theme changes, it plays a short pixel-step transition:
 * to dark it closes its eyes, sinks down and lies, then the Z's start;
 * to light it stops the Z's, gets up the same way and opens its eyes.
 * Without a frame (first load), the theme CSS picks the pose, so nothing flashes.
 */
type Frame = 'sit' | 'drowsy' | 'sink' | 'rise' | 'lying' | 'sleep';

const TO_DARK: [Frame, number][] = [
  ['drowsy', 0],
  ['sink', 450],
  ['lying', 900],
  ['sleep', 1400],
];
const TO_LIGHT: [Frame, number][] = [
  ['lying', 0],
  ['rise', 400],
  ['drowsy', 850],
  ['sit', 1300],
];

function isDark() {
  return document.documentElement.dataset.theme === 'dark';
}

export function HomeCat() {
  const [frame, setFrame] = useState<Frame | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    let dark = isDark();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function onThemeChange() {
      const next = isDark();
      if (next === dark) return;
      dark = next;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      if (reduceMotion.matches) {
        setFrame(null);
        return;
      }
      for (const [f, at] of next ? TO_DARK : TO_LIGHT) {
        timers.current.push(window.setTimeout(() => setFrame(f), at));
      }
    }

    window.addEventListener('portfolio-theme-change', onThemeChange);
    return () => {
      window.removeEventListener('portfolio-theme-change', onThemeChange);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="home-cat" data-frame={frame ?? undefined} aria-hidden="true">
      <img className="home-cat-pose cat-sit" src="/assets/cat.svg" width="28" height="28" alt="" />
      <img className="home-cat-pose cat-drowsy" src="/assets/cat-drowsy.svg" width="28" height="28" alt="" />
      <img className="home-cat-pose cat-lying" src="/assets/cat-lying.svg" width="44" height="36" alt="" />
      <img className="home-cat-pose cat-sleep" src="/assets/cat-sleep.svg" width="44" height="36" alt="" />
    </div>
  );
}
