'use client';

import { useEffect, useRef } from 'react';
import type { Work } from './v5-content';

const SIZES = '(max-width: 760px) 100vw, 50vw';
const STOP = 450; // ms the background takes to slow down after the pointer leaves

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
    </>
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
    let raf = 0;

    const enter = (e: PointerEvent) => {
      if (!fine.matches || reduce.matches || e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      video.playbackRate = 1;
      // Rejected when the pointer leaves before the video has loaded.
      video.play().catch(() => {});
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      if (video.paused) return;
      if (video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
        video.pause();
        return;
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
    };
    const show = () => {
      video.dataset.on = '';
    };

    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);
    video.addEventListener('playing', show);
    return () => {
      cancelAnimationFrame(raf);
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
      video.removeEventListener('playing', show);
    };
  }, []);

  return <video ref={ref} src={src} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
