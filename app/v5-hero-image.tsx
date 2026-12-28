'use client';
import { useLayoutEffect, useRef } from 'react';

/* Main picture of a case page, with a scroll parallax: inside its frame the picture moves slower
   than the page. It shifts only by a part of what is already off the screen, so the space it
   leaves behind is never seen. That way the picture needs no zoom, and the devices on it are
   whole while the frame is fully in view. */
const LEAVING = 0.4;
/* Small, so the tops of the devices are not cut off on the first screen. */
const ENTERING = 0.1;
/* Distance over which the shift builds up, so it doesn't start with a jerk. */
const SOFT = 120;

const shift = (hidden: number, amount: number) => (hidden > 0 ? (amount * hidden * hidden) / (hidden + SOFT) : 0);

export function CaseHeroImage({ src, position }: { src: string; position?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const box = frame.current;
    const pic = img.current;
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

  return (
    <div ref={frame} className="v5-case-hero-image">
      <img ref={img} src={src} alt="" style={position ? { objectPosition: position } : undefined} />
    </div>
  );
}
