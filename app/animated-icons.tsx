// Animated icons from Gentleface (line-round, 16 px), MIT. https://gentleface.com
// sun-moon: https://gentleface.com/icons/sun · reply-cast: https://gentleface.com/icons/reply
// arrow-up-right-climb: https://gentleface.com/icons/arrow-up-right · mail-receive: https://gentleface.com/icons/mail
// chevrons-down-up-clap: https://gentleface.com/icons/chevrons-down-up
// chevrons-up-down-push: https://gentleface.com/icons/chevrons-up-down · arrow-down-bungee: https://gentleface.com/icons/arrow-down
import { forwardRef, useId, type SVGProps } from 'react';

const SPLINE_RAYS = '0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1';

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

/** reply-cast plays on hover: 0.2–1.9 s. */
export const BACK_ARROW_TIMES = [0.2, 1.9] as const;

const DASH_TIMES =
  '0;0.104;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.624;0.633;0.654;0.675;0.75;1';
const DASH_SPLINES =
  '0 0 1 1;.6 0 .9 .4;' + Array(21).fill('0 0 1 1').join(';') + ';.37 0 .63 1;0 0 1 1';

export const ReplyCastIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function ReplyCastIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <path
          d="M12.5 12.5L12.5 9.5C12.5 7.291 10.709 5.5 8.5 5.5L2.5 5.5L1.7 5.5"
          strokeDasharray="15.294 99"
        >
          <animate
            attributeName="stroke-dasharray"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={DASH_TIMES}
            values="15.284 99;15.284 99;0 99;0 99;0 99;.143 99;.552 99;1.191 99;2.03 99;3.034 99;4.17 99;5.405 99;6.707 99;8.042 99;9.377 99;10.679 99;11.914 99;13.05 99;14.054 99;14.893 99;15.284 99;15.532 99;15.941 99;16.084 99;15.284 99;15.284 99"
            calcMode="spline"
            keySplines={DASH_SPLINES}
          />
          <animate
            attributeName="stroke-dashoffset"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={DASH_TIMES}
            values="0;0;-15.284;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0"
            calcMode="spline"
            keySplines={DASH_SPLINES}
          />
          <animate
            attributeName="visibility"
            calcMode="discrete"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes="0;0.25;0.3"
            values="visible;hidden;visible"
          />
        </path>
        <g>
          <animate
            attributeName="visibility"
            calcMode="discrete"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes="0;0.25;0.313"
            values="visible;hidden;visible"
          />
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              dur="2.4s"
              repeatCount="indefinite"
              keyTimes="0;0.3;0.624;0.633;0.654;0.675;0.75;1"
              values="0 0;0 0;0 0;-.248 0;-.657 0;-.8 0;0 0;0 0"
              calcMode="spline"
              keySplines="0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1"
            />
            <g transform="translate(2.5 5.5)">
              <g>
                <animateMotion
                  path="M10 7L10 4C10 1.791 8.209 0 6 0L0 0"
                  dur="2.4s"
                  repeatCount="indefinite"
                  keyTimes="0;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.624;0.633;0.654;0.675;1"
                  keyPoints="1;1;0;0;0.009383;0.036089;0.077951;0.132806;0.198487;0.272829;0.353668;0.438837;0.526171;0.613505;0.698674;0.779513;0.853855;0.919536;0.974391;1;1;1;1;1"
                  calcMode="linear"
                  rotate="auto"
                />
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    dur="2.4s"
                    repeatCount="indefinite"
                    keyTimes="0;1"
                    values="-180;-180"
                  />
                  <path d="M3 -3L0 0L3 3">
                    <animate
                      attributeName="d"
                      dur="2.4s"
                      repeatCount="indefinite"
                      keyTimes="0;0.175;0.25;0.3;0.404;0.557;0.675;1"
                      values="M3 -3L0 0L3 3;M3 -3L0 0L3 3;M.01 -.01L0 0L.01 .01;M.01 -.01L0 0L.01 .01;M1.6 -1.6L0 0L1.6 1.6;M2.2 -2.2L0 0L2.2 2.2;M3 -3L0 0L3 3;M3 -3L0 0L3 3"
                      calcMode="spline"
                      keySplines="0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1"
                    />
                  </path>
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
    );
  },
);

/** arrow-up-right-climb plays on hover: 0.25–1.6 s. */
export const ARROW_UP_RIGHT_TIMES = [0.25, 1.6] as const;

const CLIMB_TIMES = '0;0.104;0.175;0.308;0.313;0.55;0.625;1';
const CLIMB_SPLINES = '0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1';

export const ArrowUpRightClimbIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function ArrowUpRightClimbIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <path d="M3.5 11.5L11.5 3.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={CLIMB_TIMES}
            values="M3.5 11.5L11.5 3.5;M3.5 11.5L11.5 3.5;M3.5 11.5L11.005 3.995;M15.86 -.86L20.855 -5.855;M-10.982 25.982L-3.689 18.689;M3.5 11.5L12.066 2.934;M3.5 11.5L11.5 3.5;M3.5 11.5L11.5 3.5"
            calcMode="spline"
            keySplines={CLIMB_SPLINES}
          />
        </path>
        <path d="M6.5 3.5L11.5 3.5L11.5 8.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={CLIMB_TIMES}
            values="M6.5 3.5L11.5 3.5L11.5 8.5;M6.5 3.5L11.5 3.5L11.5 8.5;M6.005 3.995L11.005 3.995L11.005 8.995;M15.855 -5.855L20.855 -5.855L20.855 -.855;M-8.689 18.689L-3.689 18.689L-3.689 23.689;M7.066 2.934L12.066 2.934L12.066 7.934;M6.5 3.5L11.5 3.5L11.5 8.5;M6.5 3.5L11.5 3.5L11.5 8.5"
            calcMode="spline"
            keySplines={CLIMB_SPLINES}
          />
        </path>
      </svg>
    );
  },
);

/** mail-receive plays on hover: 0.2–2.5 s. */
export const MAIL_TIMES = [0.2, 2.5] as const;

export const MailReceiveIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function MailReceiveIcon(props, ref) {
    const uid = useId().replace(/\W/g, '');
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <clipPath id={`${uid}mouth`}>
          <path clipRule="evenodd" d="M-1 -20H17V3.5H-1ZM2.82 3.5L7.5 1.16H8.5L13.18 3.5Z" />
        </clipPath>
        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            dur="3.2s"
            repeatCount="indefinite"
            keyTimes="0;0.063;0.203;0.641;0.766;0.813;1"
            values="0 0;0 0;0 2.5;0 2.5;0 -.25;0 0;0 0"
            calcMode="spline"
            keySplines="0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1"
          />
          <g clipPath={`url(#${uid}mouth)`}>
            <g visibility="hidden">
              <animateTransform
                attributeName="transform"
                type="translate"
                dur="3.2s"
                repeatCount="indefinite"
                keyTimes="0;0.225;0.381;0.444;0.556;1"
                values="0 0;0 0;0 -5.7;0 -5.7;0 -13.5;0 -13.5"
                calcMode="spline"
                keySplines="0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1"
              />
              <animate
                attributeName="visibility"
                calcMode="discrete"
                dur="3.2s"
                repeatCount="indefinite"
                keyTimes="0;0.225;0.559"
                values="hidden;visible;hidden"
              />
              <path d="M3.5 4H12.5V10H3.5Z" />
              <path d="M6 5.3H10" />
            </g>
          </g>
          <path d="M3 3.5H13A1.5 1.5 0 0 1 14.5 5V11A1.5 1.5 0 0 1 13 12.5H3A1.5 1.5 0 0 1 1.5 11V5A1.5 1.5 0 0 1 3 3.5Z" />
          <path d="M1.94 3.94L7.5 9.5H8.5L14.06 3.94">
            <animate
              attributeName="d"
              dur="3.2s"
              repeatCount="indefinite"
              keyTimes="0;0.063;0.089;0.115;0.141;0.167;0.193;0.219;0.602;0.625;0.648;0.672;0.695;0.719;1"
              values="M1.94 3.94L7.5 9.5H8.5L14.06 3.94;M1.94 3.94L7.5 9.5H8.5L14.06 3.94;M1.94 3.94L7.5 9.445H8.5L14.06 3.94;M1.94 3.94L7.5 8.755H8.5L14.06 3.94;M1.94 3.94L7.5 6.72H8.5L14.06 3.94;M1.94 3.94L7.5 3.94H8.5L14.06 3.94;M1.94 3.94L7.5 1.861H8.5L14.06 3.94;M1.94 3.94L7.5 1.16H8.5L14.06 3.94;M1.94 3.94L7.5 1.861H8.5L14.06 3.94;M1.94 3.94L7.5 3.94H8.5L14.06 3.94;M1.94 3.94L7.5 6.72H8.5L14.06 3.94;M1.94 3.94L7.5 8.755H8.5L14.06 3.94;M1.94 3.94L7.5 9.445H8.5L14.06 3.94;M1.94 3.94L7.5 9.5H8.5L14.06 3.94;M1.94 3.94L7.5 9.5H8.5L14.06 3.94"
            />
          </path>
        </g>
      </svg>
    );
  },
);

/** chevrons-down-up-clap plays on hover: 0.25–1.3 s. */
export const CHEVRONS_DOWN_UP_TIMES = [0.25, 1.3] as const;

const CLAP_TIMES = '0;0.104;0.175;0.258;0.3;0.425;0.5;1';
const CLAP_SPLINES = '0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1';

export const ChevronsDownUpClapIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function ChevronsDownUpClapIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <path d="M4.5 2.5L7.5 5.5L10.5 2.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={CLAP_TIMES}
            values="M4.5 2.5L7.5 5.5L10.5 2.5;M4.5 2.5L7.5 5.5L10.5 2.5;M4.5 1.8L7.5 4.8L10.5 1.8;M4.5 3.5L7.5 6.5L10.5 3.5;M4.5 3.5L7.5 6.5L10.5 3.5;M4.5 2.1L7.5 5.1L10.5 2.1;M4.5 2.5L7.5 5.5L10.5 2.5;M4.5 2.5L7.5 5.5L10.5 2.5"
            calcMode="spline"
            keySplines={CLAP_SPLINES}
          />
        </path>
        <path d="M4.5 12.5L7.5 9.5L10.5 12.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={CLAP_TIMES}
            values="M4.5 12.5L7.5 9.5L10.5 12.5;M4.5 12.5L7.5 9.5L10.5 12.5;M4.5 13.2L7.5 10.2L10.5 13.2;M4.5 11.5L7.5 8.5L10.5 11.5;M4.5 11.5L7.5 8.5L10.5 11.5;M4.5 12.9L7.5 9.9L10.5 12.9;M4.5 12.5L7.5 9.5L10.5 12.5;M4.5 12.5L7.5 9.5L10.5 12.5"
            calcMode="spline"
            keySplines={CLAP_SPLINES}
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

/** Rest 0 s; push plays 0.25–1.3 s. */
export const CHEVRONS_UP_DOWN_TIMES = [0.25, 1.3] as const;

export const ChevronsUpDownPushIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function ChevronsUpDownPushIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <path d="M4.5 5.5L7.5 2.5L10.5 5.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={CLAP_TIMES}
            values="M4.5 5.5L7.5 2.5L10.5 5.5;M4.5 5.5L7.5 2.5L10.5 5.5;M4.5 6.2L7.5 3.2L10.5 6.2;M4.5 4.5L7.5 1.5L10.5 4.5;M4.5 4.5L7.5 1.5L10.5 4.5;M4.5 5.9L7.5 2.9L10.5 5.9;M4.5 5.5L7.5 2.5L10.5 5.5;M4.5 5.5L7.5 2.5L10.5 5.5"
            calcMode="spline"
            keySplines={CLAP_SPLINES}
          />
        </path>
        <path d="M4.5 9.5L7.5 12.5L10.5 9.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={CLAP_TIMES}
            values="M4.5 9.5L7.5 12.5L10.5 9.5;M4.5 9.5L7.5 12.5L10.5 9.5;M4.5 8.8L7.5 11.8L10.5 8.8;M4.5 10.5L7.5 13.5L10.5 10.5;M4.5 10.5L7.5 13.5L10.5 10.5;M4.5 9.1L7.5 12.1L10.5 9.1;M4.5 9.5L7.5 12.5L10.5 9.5;M4.5 9.5L7.5 12.5L10.5 9.5"
            calcMode="spline"
            keySplines={CLAP_SPLINES}
          />
        </path>
      </svg>
    );
  },
);

/** Rest 0 s; bungee plays 0.25–1.6 s. */
export const ARROW_DOWN_TIMES = [0.25, 1.6] as const;

const BUNGEE_TIMES = '0;0.104;0.175;0.308;0.313;0.55;0.625;1';
const BUNGEE_SPLINES = '0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1';

export const ArrowDownBungeeIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function ArrowDownBungeeIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <path d="M7.5 2.5L7.5 12.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={BUNGEE_TIMES}
            values="M7.5 2.5L7.5 12.5;M7.5 2.5L7.5 12.5;M7.5 2.5L7.5 11.8;M7.5 17.01L7.5 21.01;M7.5 -14.01L7.5 -5.01;M7.5 2.5L7.5 13.3;M7.5 2.5L7.5 12.5;M7.5 2.5L7.5 12.5"
            calcMode="spline"
            keySplines={BUNGEE_SPLINES}
          />
        </path>
        <path d="M11.5 8.5L7.5 12.5L3.5 8.5">
          <animate
            attributeName="d"
            dur="2.4s"
            repeatCount="indefinite"
            keyTimes={BUNGEE_TIMES}
            values="M11.5 8.5L7.5 12.5L3.5 8.5;M11.5 8.5L7.5 12.5L3.5 8.5;M11.5 7.8L7.5 11.8L3.5 7.8;M11.5 17.01L7.5 21.01L3.5 17.01;M11.5 -9.01L7.5 -5.01L3.5 -9.01;M11.5 9.3L7.5 13.3L3.5 9.3;M11.5 8.5L7.5 12.5L3.5 8.5;M11.5 8.5L7.5 12.5L3.5 8.5"
            calcMode="spline"
            keySplines={BUNGEE_SPLINES}
          />
        </path>
      </svg>
    );
  },
);

/** Gentleface "forward" animated (forward-relay), MIT. Rest 0 s; plays 0.2–1.9 s. */
export const FORWARD_TIMES = [0.2, 1.9] as const;

const RELAY_TIMES = '0;0.104;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.624;0.633;0.654;0.675;0.75;1';
const RELAY_SPLINES = '0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1';

export const ForwardRelayIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function ForwardRelayIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <path d="M2.5 12.5L2.5 9.5C2.5 7.291 4.291 5.5 6.5 5.5L12.5 5.5L13.3 5.5" strokeDasharray="15.294 99">
          <animate attributeName="stroke-dasharray" dur="2.4s" repeatCount="indefinite" keyTimes={RELAY_TIMES} values="15.284 99;15.284 99;0 99;0 99;0 99;.143 99;.552 99;1.191 99;2.03 99;3.034 99;4.17 99;5.405 99;6.707 99;8.042 99;9.377 99;10.679 99;11.914 99;13.05 99;14.054 99;14.893 99;15.284 99;15.532 99;15.941 99;16.084 99;15.284 99;15.284 99" calcMode="spline" keySplines={RELAY_SPLINES} />
          <animate attributeName="stroke-dashoffset" dur="2.4s" repeatCount="indefinite" keyTimes={RELAY_TIMES} values="0;0;-15.284;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0" calcMode="spline" keySplines={RELAY_SPLINES} />
          <animate attributeName="visibility" calcMode="discrete" dur="2.4s" repeatCount="indefinite" keyTimes="0;0.25;0.3" values="visible;hidden;visible" />
        </path>
        <g>
          <animate attributeName="visibility" calcMode="discrete" dur="2.4s" repeatCount="indefinite" keyTimes="0;0.25;0.313" values="visible;hidden;visible" />
          <g>
            <animateTransform attributeName="transform" type="translate" dur="2.4s" repeatCount="indefinite" keyTimes="0;0.3;0.624;0.633;0.654;0.675;0.75;1" values="0 0;0 0;0 0;.248 0;.657 0;.8 0;0 0;0 0" calcMode="spline" keySplines="0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1" />
            <g transform="translate(12.5 5.5)">
              <g>
                <animateMotion path="M-10 7L-10 4C-10 1.791 -8.209 0 -6 0L0 0" dur="2.4s" repeatCount="indefinite" keyTimes="0;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.624;0.633;0.654;0.675;1" keyPoints="1;1;0;0;0.009383;0.036089;0.077951;0.132806;0.198487;0.272829;0.353668;0.438837;0.526171;0.613505;0.698674;0.779513;0.853855;0.919536;0.974391;1;1;1;1;1" calcMode="linear" rotate="auto" />
                <path d="M-3 -3L0 0L-3 3">
                  <animate attributeName="d" dur="2.4s" repeatCount="indefinite" keyTimes="0;0.175;0.25;0.3;0.404;0.557;0.675;1" values="M-3 -3L0 0L-3 3;M-3 -3L0 0L-3 3;M-.01 -.01L0 0L-.01 .01;M-.01 -.01L0 0L-.01 .01;M-1.6 -1.6L0 0L-1.6 1.6;M-2.2 -2.2L0 0L-2.2 2.2;M-3 -3L0 0L-3 3;M-3 -3L0 0L-3 3" calcMode="spline" keySplines="0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1" />
                </path>
              </g>
            </g>
          </g>
        </g>
      </svg>
    );
  },
);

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

/** sparkles-spark (Gentleface, MIT) plays on hover: 0.3–1.95 s. Used on "Ask AI". */
export const SPARKLES_TIMES = [0.3, 1.95] as const;

export const SparklesSparkIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  function SparklesSparkIcon(props, ref) {
    return (
      <svg ref={ref} {...svgBase} {...props}>
        <path d="M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z">
          <animate
            attributeName="d"
            dur="2.8s"
            repeatCount="indefinite"
            keyTimes="0;0.107;0.2;0.236;0.307;0.536;0.564;0.621;1"
            values="M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M4.959 6.957C5.663 8.341 6.493 8.88 8.043 8.959C6.659 9.663 6.12 10.493 6.041 12.043C5.337 10.659 4.507 10.12 2.957 10.041C4.341 9.337 4.88 8.507 4.959 6.957Z;M6.002 4.726C5.793 8.626 6.416 9.395 10.274 10.002C6.374 9.793 5.605 10.416 4.998 14.274C5.207 10.374 4.584 9.605 .726 8.998C4.626 9.207 5.395 8.584 6.002 4.726Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M5.5 5C5.8 8.4 6.6 9.2 10 9.5C6.6 9.8 5.8 10.6 5.5 14C5.2 10.6 4.4 9.8 1 9.5C4.4 9.2 5.2 8.4 5.5 5Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z"
            calcMode="spline"
            keySplines="0 0 1 1;.6 0 .25 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1"
          />
        </path>
        <path d="M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z">
          <animate
            attributeName="d"
            dur="2.8s"
            repeatCount="indefinite"
            keyTimes="0;0.107;0.171;0.236;0.321;0.386;1"
            values="M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z;M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z;M11.5 4.35C11.525 4.425 11.575 4.475 11.65 4.5C11.575 4.525 11.525 4.575 11.5 4.65C11.475 4.575 11.425 4.525 11.35 4.5C11.425 4.475 11.475 4.425 11.5 4.35Z;M8 7.35C8.025 7.425 8.075 7.475 8.15 7.5C8.075 7.525 8.025 7.575 8 7.65C7.975 7.575 7.925 7.525 7.85 7.5C7.925 7.475 7.975 7.425 8 7.35Z;M11.5 .75C11.813 3.563 12.438 4.188 15.25 4.5C12.438 4.813 11.813 5.438 11.5 8.25C11.188 5.438 10.563 4.813 7.75 4.5C10.563 4.188 11.188 3.563 11.5 .75Z;M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z;M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z"
            calcMode="spline"
            keySplines="0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1"
          />
          <animate attributeName="visibility" calcMode="discrete" dur="2.8s" repeatCount="indefinite" keyTimes="0;0.171;0.239" values="visible;hidden;visible" />
        </path>
      </svg>
    );
  },
);

/* Gentleface "arrow-up" animated (arrow-up-flap), MIT. Composer send button. */
export const ARROW_UP_TIMES = [0.25, 1.6] as const;
const ARROW_UP_KEYS = '0;0.104;0.175;0.308;0.313;0.55;0.625;1';
const ARROW_UP_SPLINES = '0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1';
export const ArrowUpFlapIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function ArrowUpFlapIcon(props, ref) {
  return (
    <svg ref={ref} {...svgBase} {...props}>
      <path d="M7.5 12.5L7.5 2.5">
        <animate
          attributeName="d"
          dur="2.4s"
          repeatCount="indefinite"
          keyTimes={ARROW_UP_KEYS}
          values="M7.5 12.5L7.5 2.5;M7.5 12.5L7.5 2.5;M7.5 12.5L7.5 3.2;M7.5 -1.01L7.5 -5.01;M7.5 30.01L7.5 21.01;M7.5 12.5L7.5 1.7;M7.5 12.5L7.5 2.5;M7.5 12.5L7.5 2.5"
          calcMode="spline"
          keySplines={ARROW_UP_SPLINES}
        />
      </path>
      <path d="M3.5 6.5L7.5 2.5L11.5 6.5">
        <animate
          attributeName="d"
          dur="2.4s"
          repeatCount="indefinite"
          keyTimes={ARROW_UP_KEYS}
          values="M3.5 6.5L7.5 2.5L11.5 6.5;M3.5 6.5L7.5 2.5L11.5 6.5;M3.5 7.2L7.5 3.2L11.5 7.2;M3.5 -1.01L7.5 -5.01L11.5 -1.01;M3.5 25.01L7.5 21.01L11.5 25.01;M3.5 5.7L7.5 1.7L11.5 5.7;M3.5 6.5L7.5 2.5L11.5 6.5;M3.5 6.5L7.5 2.5L11.5 6.5"
          calcMode="spline"
          keySplines={ARROW_UP_SPLINES}
        />
      </path>
    </svg>
  );
});

/* apps-gather (Gentleface "apps", MIT, https://gentleface.com/icons/apps) and a 4-column
   twin drawn for the Fun page in the same style: the outer dots and then the inner ones fall
   into the centre, which swells as it takes them, then they kick back out past their places
   and settle. Rest at 0 s; play 0.25–1.85 s. */
export const APPS_TIMES = [0.25, 1.85] as const;

const GATHER_SPLINES = '0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1';
const GATHER_R_SPLINES = '0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1';
const GATHER_KEYS = {
  outer: { move: '0;0.115;0.154;0.292;0.492;0.623;0.692;1', r: '0;0.154;0.292;0.492;0.569;1' },
  inner: { move: '0;0.146;0.185;0.323;0.454;0.585;0.654;1', r: '0;0.185;0.323;0.454;0.531;1' },
};

function GatherDot({ x, y, r, cx, cy, group }: { x: number; y: number; r: number; cx: number; cy: number; group: 'outer' | 'inner' }) {
  const k = GATHER_KEYS[group];
  const path = (p: number, c: number) =>
    [p, p, p + (p - c) * 0.1, c, c, p + (p - c) * 0.12, p, p].map((v) => +v.toFixed(3)).join(';');
  const small = +(r * 0.6).toFixed(3);
  return (
    <circle fill="currentColor" stroke="none" cx={x} cy={y} r={r}>
      <animate attributeName="cx" dur="2.6s" repeatCount="indefinite" keyTimes={k.move} values={path(x, cx)} calcMode="spline" keySplines={GATHER_SPLINES} />
      <animate attributeName="cy" dur="2.6s" repeatCount="indefinite" keyTimes={k.move} values={path(y, cy)} calcMode="spline" keySplines={GATHER_SPLINES} />
      <animate attributeName="r" dur="2.6s" repeatCount="indefinite" keyTimes={k.r} values={`${r};${r};${small};${small};${r};${r}`} calcMode="spline" keySplines={GATHER_R_SPLINES} />
    </circle>
  );
}

function GatherCore({ cx, cy, r, peak }: { cx: number; cy: number; r: number; peak: number }) {
  return (
    <circle fill="currentColor" stroke="none" cx={cx} cy={cy} r={r}>
      <animate attributeName="r" dur="2.6s" repeatCount="indefinite" keyTimes="0;0.277;0.338;0.454;0.515;0.585;1" values={`${r};${r};${peak};${peak};${r ? r * 0.8 : 0};${r};${r}`} calcMode="spline" keySplines="0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1" />
    </circle>
  );
}

/** 3 × 3 dots (Gentleface apps, animated as apps-gather). */
export const AppsGatherIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function AppsGatherIcon(props, ref) {
  const at = [2.5, 7.5, 12.5];
  return (
    <svg ref={ref} {...svgBase} {...props}>
      {at.flatMap((y, row) =>
        at.map((x, col) =>
          row === 1 && col === 1 ? (
            <GatherCore key="c" cx={7.5} cy={7.5} r={1.5} peak={2.4} />
          ) : (
            <GatherDot key={`${x}-${y}`} x={x} y={y} r={1.5} cx={7.5} cy={7.5} group={row !== 1 && col !== 1 ? 'outer' : 'inner'} />
          ),
        ),
      )}
    </svg>
  );
});

/** 4 × 3 dots (Denys's Figma icon for the four-column view), animated like apps-gather:
    the outer columns gather first, the inner ones next, into a centre that swells. */
export const ColumnsGatherIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function ColumnsGatherIcon(props, ref) {
  const xs = [1.333, 5.778, 10.222, 14.667];
  const ys = [3.385, 8, 12.615];
  return (
    <svg ref={ref} {...svgBase} {...props}>
      <GatherCore cx={8} cy={8} r={0} peak={2.4} />
      {ys.flatMap((y) =>
        xs.map((x, col) => (
          <GatherDot key={`${x}-${y}`} x={x} y={y} r={1.333} cx={8} cy={8} group={col === 0 || col === 3 ? 'outer' : 'inner'} />
        )),
      )}
    </svg>
  );
});

/* panorama-pan (Gentleface "panorama", MIT, https://gentleface.com/icons/panorama): the view
   pans along the wide picture and back. Rest at 0 s; play 0.3–2.7 s. */
export const PANORAMA_TIMES = [0.3, 2.7] as const;

const PANO_EDGE = 'M1.5 13.513L1.5 2.487C5.418 5.171 10.582 5.171 14.5 2.487L14.5 13.513C10.582 10.829 5.418 10.829 1.5 13.513Z';
const PANO_LEFT = 'M1.5 13.513L1.5 2.487C3.418 5.171 8.582 5.171 14.5 2.487L14.5 13.513C8.582 10.829 3.418 10.829 1.5 13.513Z';
const PANO_RIGHT = 'M1.5 13.513L1.5 2.487C7.418 5.171 12.582 5.171 14.5 2.487L14.5 13.513C12.582 10.829 7.418 10.829 1.5 13.513Z';
const PANO_D = [PANO_EDGE, PANO_EDGE, PANO_LEFT, PANO_EDGE, PANO_EDGE, PANO_RIGHT, PANO_EDGE, PANO_EDGE].join(';');
const PANO_D_KEYS = '0;0.094;0.225;0.356;0.525;0.663;0.8;1';
const PANO_D_SPLINES = '0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1';
const PANO_T_KEYS = '0;0.094;0.356;0.525;0.8;0.862;1';
const PANO_T_SPLINES = '0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1';

export const PanoramaPanIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function PanoramaPanIcon(props, ref) {
  const uid = useId().replace(/\W/g, '');
  const edge = <animate attributeName="d" dur="3.2s" repeatCount="indefinite" keyTimes={PANO_D_KEYS} values={PANO_D} calcMode="spline" keySplines={PANO_D_SPLINES} />;
  return (
    <svg ref={ref} {...svgBase} {...props}>
      <clipPath id={`${uid}pano`}>
        <path d={PANO_EDGE}>{edge}</path>
      </clipPath>
      <path d={PANO_EDGE}>{edge}</path>
      <g clipPath={`url(#${uid}pano)`}>
        <g>
          <animateTransform attributeName="transform" type="translate" dur="3.2s" repeatCount="indefinite" keyTimes={PANO_T_KEYS} values="0 0;0 0;-11 0;-11 0;.5 0;0 0;0 0" calcMode="spline" keySplines={PANO_T_SPLINES} />
          <path d="M-1 14L1.5 11.5L4.439 8.561C5.025 7.975 5.975 7.975 6.561 8.561L9.614 11.614L12 14" />
          <path d="M14.5 14L19.439 9.061C20.025 8.475 20.975 8.475 21.561 9.061L26 13.5" />
        </g>
        <g>
          <animateTransform attributeName="transform" type="translate" dur="3.2s" repeatCount="indefinite" keyTimes={PANO_T_KEYS} values="0 0;0 0;-5.5 0;-5.5 0;.25 0;0 0;0 0" calcMode="spline" keySplines={PANO_T_SPLINES} />
          <path fill="currentColor" stroke="none" d="M10 7C10 6.448 10.448 6 11 6C11.552 6 12 6.448 12 7C12 7.552 11.552 8 11 8C10.448 8 10 7.552 10 7Z" />
        </g>
      </g>
    </svg>
  );
});

/** check-write (Gentleface, MIT): the tick writes itself from nothing, 0.55–1.3 s. */
export const CHECK_TIMES = [0.55, 1.3] as const;

const CHECK_KEYS = '0;0.136;0.2;0.232;0.234;0.309;0.311;0.364;0.386;0.477;1';

export const CheckWriteIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function CheckWriteIcon(props, ref) {
  return (
    <svg ref={ref} {...svgBase} {...props}>
      <path d="M2.5 8.5L5.5 11.5L12.5 4.5" pathLength="1">
        <animate attributeName="stroke-dasharray" dur="2.2s" repeatCount="indefinite" keyTimes={CHECK_KEYS} values="1.05 2;1.05 2;.3 2;.14 2;0 2;0 2;.14 2;.3 2;.31 2;1.05 2;1.05 2" calcMode="spline" keySplines="0 0 1 1;.6 0 .9 .4;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;0 0 1 1" />
        <animate attributeName="visibility" calcMode="discrete" dur="2.2s" repeatCount="indefinite" keyTimes="0;0.232;0.311" values="visible;hidden;visible" />
        <animate attributeName="d" dur="2.2s" repeatCount="indefinite" keyTimes="0;0.436;0.482;0.545;1" values="M2.5 8.5L5.5 11.5L12.5 4.5;M2.5 8.5L5.5 11.5L12.5 4.5;M2.5 8.5L5.5 11.5L12.9 4.1;M2.5 8.5L5.5 11.5L12.5 4.5;M2.5 8.5L5.5 11.5L12.5 4.5" calcMode="spline" keySplines="0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1" />
      </path>
    </svg>
  );
});
