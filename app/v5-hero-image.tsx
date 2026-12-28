'use client';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { slowStop, SoundWaves } from './v5-card-cover';
import type { Work } from './v5-content';

/* First visual of a case page (Figma 985:35884): the layers of the homepage card in a wider frame.
   Scroll parallax: inside its frame the picture moves slower
   than the page. It shifts only by a part of what is already off the screen, so the space it
   leaves behind is never seen. That way the picture needs no zoom, and the devices on it are
   whole while the frame is fully in view. */
const LEAVING = 0.4;
/* Small, so the tops of the devices are not cut off on the first screen. */
const ENTERING = 0.1;
/* Distance over which the shift builds up, so it doesn't start with a jerk. */
const SOFT = 120;

const shift = (hidden: number, amount: number) => (hidden > 0 ? (amount * hidden * hidden) / (hidden + SOFT) : 0);

export function CaseHeroImage({ work }: { work: Work }) {
  const frame = useRef<HTMLDivElement>(null);
  const layers = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const box = frame.current;
    const pic = layers.current;
    if (!box || !pic) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduce.matches) {
        pic.style.transform = '';
        return;
      }
      // Layout position, not getBoundingClientRect: the frame itself rises in on load.
      let top = -scrollY;
      for (let el: HTMLElement | null = box; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
      const height = box.offsetHeight;
      if (top < -height || top > innerHeight) return;
      const y = shift(-top, LEAVING) - shift(top + height - innerHeight, ENTERING);
      pic.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    reduce.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      reduce.removeEventListener('change', queue);
    };
  }, []);

  // A photo with the device in it has its own wide version. A soft background is only cropped, and the screen is made smaller.
  const base = work.image;
  const wide = work.photo ? `${base}-hero` : `${base}-bg`;
  return (
    <div ref={frame} className="v5-case-hero-image" data-photo={work.photo ? '' : undefined}>
      <div ref={layers} className="v5-case-hero-layers">
        <picture>
          <source media="(max-width: 760px)" srcSet={`${base}-bg.webp`} />
          <img src={`${wide}.webp`} alt="" fetchPriority="high" />
        </picture>
        <HeroVideo src={`${wide}.mp4`} />
        <div className="v5-case-hero-screen">
          <img
            src={`${base}-screen-1080.webp`}
            srcSet={`${base}-screen-1080.webp 1080w, ${base}-screen-1800.webp 1800w, ${base}-screen-2070.webp 2070w`}
            sizes={work.photo ? '100vw' : '(max-width: 760px) 100vw, 81vw'}
            alt=""
          />
          {work.soundWaves && <SoundWaves />}
        </div>
      </div>
    </div>
  );
}

/* The background moves once (8 s) when the visual first comes into view after the page has opened, and
   stops on the frame it started from. With the pointer over it, it moves again. Phones and reduced
   motion keep the still picture and don't load the video. */
function HeroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const frame = video?.closest<HTMLElement>('.v5-case-hero-image');
    if (!video || !frame) return;
    const still = !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) return;
    let intro = false;
    let cancel = () => {};
    const play = () => {
      cancel();
      video.playbackRate = 1;
      video.play().catch(() => {});
    };

    // The frame rises in when the page's own entrance starts; before that the curtain covers it.
    let ready = false;
    let seen = false;
    const start = () => {
      if (!ready || !seen || intro) return;
      intro = true;
      watch.disconnect();
      play();
    };
    const watch = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        start();
      },
      { threshold: 0.3 },
    );
    watch.observe(frame);
    const entrance = frame.getAnimations();
    Promise.allSettled(entrance.map((a) => a.finished)).then(() => {
      ready = true;
      start();
    });

    const enter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      video.loop = true;
      play();
    };
    const leave = () => {
      video.loop = false;
      // The first run always goes to its end.
      if (done) {
        cancel();
        cancel = slowStop(video);
      }
    };
    let done = false;
    const end = () => {
      done = true;
    };
    const show = () => {
      video.dataset.on = '';
    };

    frame.addEventListener('pointerenter', enter);
    frame.addEventListener('pointerleave', leave);
    video.addEventListener('ended', end);
    video.addEventListener('playing', show);
    return () => {
      cancel();
      watch.disconnect();
      ready = false;
      frame.removeEventListener('pointerenter', enter);
      frame.removeEventListener('pointerleave', leave);
      video.removeEventListener('ended', end);
      video.removeEventListener('playing', show);
    };
  }, []);

  return <video ref={ref} src={src} muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
