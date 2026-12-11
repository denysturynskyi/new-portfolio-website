// Animated icons from Gentleface (line-round, 16 px), MIT. https://gentleface.com
// sun-moon: https://gentleface.com/icons/sun · arrow-left-whip: https://gentleface.com/icons/arrow-left
import { forwardRef, type SVGProps } from 'react';

const SPLINE_RAYS = '0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1';
const SPLINE_ARROW = '0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1';
const ARROW_TIMES = '0;0.104;0.175;0.308;0.313;0.55;0.625;1';

/* Each ray: [ray path, retracted path, keyTimes for d, keyTimes for visibility]. */
const RAYS: Array<[string, string, string, string]> = [
  ['M7.5 1.5L7.5 2.5', 'M7.5 2.5L7.5 2.5', '0;0.184;0.258;0.683;0.767;1', '0;0.258;0.683'],
  ['M12.5 2.5L11.5 3.5', 'M11.5 3.5L11.5 3.5', '0;0.193;0.267;0.674;0.758;1', '0;0.267;0.674'],
  ['M13.5 7.5L12.5 7.5', 'M12.5 7.5L12.5 7.5', '0;0.203;0.276;0.664;0.749;1', '0;0.276;0.664'],
  ['M12.5 12.5L11.5 11.5', 'M11.5 11.5L11.5 11.5', '0;0.212;0.286;0.655;0.739;1', '0;0.286;0.655'],
  ['M7.5 13.5L7.5 12.5', 'M7.5 12.5L7.5 12.5', '0;0.221;0.295;0.646;0.73;1', '0;0.295;0.646'],
  ['M2.5 12.5L3.5 11.5', 'M3.5 11.5L3.5 11.5', '0;0.23;0.304;0.637;0.721;1', '0;0.304;0.637'],
  ['M1.5 7.5L2.5 7.5', 'M2.5 7.5L2.5 7.5', '0;0.239;0.313;0.628;0.712;1', '0;0.313;0.628'],
  ['M2.5 2.5L3.5 3.5', 'M3.5 3.5L3.5 3.5', '0;0.249;0.322;0.618;0.703;1', '0;0.322;0.618'],
];

const SUN_RING =
  'M6.346 4.731C5.093 5.253 4.346 6.552 4.526 7.898C4.707 9.244 5.768 10.301 7.115 10.475C8.461 10.65 9.757 9.898 10.274 8.642C10.736 7.52 10.477 6.23 9.617 5.374C8.757 4.518 7.466 4.264 6.346 4.731';
const MOON =
  'M5.5 2C2.787 3.13 1.171 5.94 1.556 8.853C1.942 11.766 4.234 14.058 7.147 14.444C10.06 14.829 12.87 13.213 14 10.5C11.61 11.103 9.08 10.405 7.337 8.663C5.595 6.92 4.897 4.39 5.5 2.001';

const svgBase = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 16 16',
  width: 16,
  height: 16,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.001,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/** Sun at 0 s, moon held at 2.15 s. On: 0.7–1.75 s (sun → moon), off: 2.3–3.1 s (moon → sun). */
export const SUN_MOON_TIMES = { on: [0.7, 1.75], hold: 2.15, off: [2.3, 3.1] } as const;

export const SunMoonIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function SunMoonIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        {RAYS.map(([ray, dot, times, visTimes]) => (
          <path key={ray} d={ray}>
            <animate
              attributeName="d"
              dur="3.8s"
              repeatCount="indefinite"
              keyTimes={times}
              values={[ray, ray, dot, dot, ray, ray].join(';')}
              calcMode="spline"
              keySplines={SPLINE_RAYS}
            />
            <animate
              attributeName="visibility"
              calcMode="discrete"
              dur="3.8s"
              repeatCount="indefinite"
              keyTimes={visTimes}
              values="visible;hidden;visible"
            />
          </path>
        ))}
        <path d={SUN_RING}>
          <animate
            attributeName="d"
            dur="3.8s"
            repeatCount="indefinite"
            keyTimes="0;0.237;0.447;0.605;0.816;1"
            values={[SUN_RING, SUN_RING, MOON, MOON, SUN_RING, SUN_RING].join(';')}
            calcMode="spline"
            keySplines="0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1"
          />
        </path>
      </svg>
    );
  },
);

/** Plays on hover: 0.25–1.6 s. */
export const ARROW_LEFT_TIMES = [0.25, 1.6] as const;

const arrowLine = [
  'M12.5 7.5L2.5 7.5',
  'M12.5 7.5L2.5 7.5',
  'M12.5 7.5L3.2 7.5',
  'M-1.01 7.5L-5.01 7.5',
  'M30.01 7.5L21.01 7.5',
  'M12.5 7.5L1.7 7.5',
  'M12.5 7.5L2.5 7.5',
  'M12.5 7.5L2.5 7.5',
].join(';');
const arrowHead = [
  'M6.5 3.5L2.5 7.5L6.5 11.5',
  'M6.5 3.5L2.5 7.5L6.5 11.5',
  'M7.2 3.5L3.2 7.5L7.2 11.5',
  'M-1.01 3.5L-5.01 7.5L-1.01 11.5',
  'M25.01 3.5L21.01 7.5L25.01 11.5',
  'M5.7 3.5L1.7 7.5L5.7 11.5',
  'M6.5 3.5L2.5 7.5L6.5 11.5',
  'M6.5 3.5L2.5 7.5L6.5 11.5',
].join(';');

export const ArrowLeftWhipIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function ArrowLeftWhipIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <path d="M12.5 7.5L2.5 7.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={ARROW_TIMES}
            values={arrowLine}
            calcMode="spline"
            keySplines={SPLINE_ARROW}
          />
        </path>
        <path d="M6.5 3.5L2.5 7.5L6.5 11.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={ARROW_TIMES}
            values={arrowHead}
            calcMode="spline"
            keySplines={SPLINE_ARROW}
          />
        </path>
      </svg>
    );
  },
);

/* Minimal SMIL player: the icons rest paused and play one range on demand. */
const timers = new WeakMap<SVGSVGElement, number>();

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function restAt(svg: SVGSVGElement | null, time: number) {
  if (!svg) return;
  const timer = timers.get(svg);
  if (timer) window.clearTimeout(timer);
  svg.pauseAnimations();
  svg.setCurrentTime(time);
  // Hidden by CSS until first paused, so the loop never flashes before hydration.
  svg.dataset.ready = '';
}

/** Plays [from, to], then rests at `restTime` (defaults to `to`). */
export function playRange(
  svg: SVGSVGElement | null,
  [from, to]: readonly [number, number],
  restTime: number = to,
) {
  if (!svg) return;
  restAt(svg, from);
  if (reducedMotion()) {
    svg.setCurrentTime(restTime);
    return;
  }
  svg.unpauseAnimations();
  timers.set(
    svg,
    window.setTimeout(() => restAt(svg, restTime), (to - from) * 1000),
  );
}
