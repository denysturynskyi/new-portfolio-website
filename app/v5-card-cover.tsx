'use client';

import { useEffect, useRef } from 'react';
import type { Work } from './v5-content';

const SIZES = '(max-width: 760px) 100vw, 50vw';
const STOP = 450; // ms the background takes to slow down after the pointer leaves

/* Slows a playing video to a stop. Returns a function that cancels it. */
export function slowStop(video: HTMLVideoElement) {
  let raf = 0;
  if (video.paused) return () => {};
  if (video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
    video.pause();
    return () => {};
  }
  const from = performance.now();
  const slow = (now: number) => {
    const rate = 1 - (now - from) / STOP;
    if (rate <= 0.1) {
      video.pause();
      return;
    }
    video.playbackRate = Math.min(1, rate);
    raf = requestAnimationFrame(slow);
  };
  raf = requestAnimationFrame(slow);
  return () => cancelAnimationFrame(raf);
}

function Picture({ base }: { base: string }) {
  return (
    <img
      src={`${base}-1080.webp`}
      srcSet={`${base}-1080.webp 1080w, ${base}-1800.webp 1800w`}
      sizes={SIZES}
      alt=""
      loading="lazy"
    />
  );
}

/* Case card cover. A plain cover is one picture. A layered one is a still background, a video of
   the same background and the app screen on top. The still is the first frame of the video, so the
   video starts without a jump. It loads on the first hover and plays with a mouse only; when the
   pointer leaves, it slows to a stop and goes on from that frame next time. */
export function CardCover({ work }: { work: Work }) {
  if (!work.layered) return <Picture base={work.image} />;
  return (
    <>
      <img src={`${work.image}-bg.webp`} alt="" loading="lazy" />
      <CoverVideo src={`${work.image}-bg.mp4`} />
      <Picture base={`${work.image}-screen`} />
      {work.soundWaves && <SoundWaves />}
      {work.playing && <Playing {...work.playing} />}
    </>
  );
}

/* Lies exactly over the same picture on the screen layer, so nothing changes until it moves. */
function Playing({ src, box: [x, y, w, h] }: NonNullable<Work['playing']>) {
  const pct = (part: number, whole: number) => `${((part / whole) * 100).toFixed(3)}%`;
  return (
    <div className="v5-card-playing" aria-hidden="true">
      <div style={{ left: pct(x, 2070), top: pct(y, 1500), width: pct(w, 2070), height: pct(h, 1500) }}>
        <img src={src} alt="" loading="lazy" />
      </div>
    </div>
  );
}

/* The two sound waves of the Active Lens call bar (Figma 983:34302). The screen picture has their
   boxes empty, so that the bars can move. Positions are in the cover's 2070x1500 canvas. */
const WAVES_X = [716.25, 1276.25];
const BARS: Array<[height: number, color: string]> = [
  [12.5, '#cb1ba4'],
  [17.5, '#b5289c'],
  [30, '#9e36a7'],
  [35, '#8045b4'],
  [25, '#6856c2'],
  [30, '#4b65cf'],
  [40, '#3174da'],
  [25, '#1583e7'],
  [25, '#0292f1'],
  [35, '#109aec'],
  [25, '#1ea2e7'],
  [17.5, '#2aaae1'],
  [12.5, '#3ab4db'],
];

export function SoundWaves() {
  return (
    <svg className="v5-card-waves" viewBox="0 0 2070 1500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {WAVES_X.map((x, wave) =>
        BARS.map(([height, color], i) => (
          <rect
            key={`${wave}-${i}`}
            x={x + i * 6.25}
            y={1250 - height / 2}
            width="2.5"
            height={height}
            rx="1.25"
            fill={color}
            // Uneven lengths keep neighbours out of step, so it looks like speech.
            style={{ animationDuration: `${900 + ((i * 5 + wave * 3) % 7) * 130}ms` }}
          />
        )),
      )}
    </svg>
  );
}

function CoverVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest<HTMLElement>('.v5-card')?.firstElementChild as HTMLElement | null;
    if (!video || !card) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancel = () => {};

    const enter = (e: PointerEvent) => {
      if (!fine.matches || reduce.matches || e.pointerType !== 'mouse') return;
      cancel();
      video.playbackRate = 1;
      // Rejected when the pointer leaves before the video has loaded.
      video.play().catch(() => {});
    };
    const leave = () => {
      cancel();
      cancel = slowStop(video);
    };
    const show = () => {
      video.dataset.on = '';
    };

    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);
    video.addEventListener('playing', show);
    return () => {
      cancel();
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
      video.removeEventListener('playing', show);
    };
  }, []);

  return <video ref={ref} src={src} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
