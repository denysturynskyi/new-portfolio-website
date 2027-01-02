// Animated icons from Gentleface (line-round, 16 px), MIT. https://gentleface.com
// compass-settle: https://gentleface.com/icons/compass · workflow-next: https://gentleface.com/icons/workflow
// mic-sparkle-listen: https://gentleface.com/icons/mic-sparkle · toy-brick-stack: https://gentleface.com/icons/toy-brick
import { forwardRef, useId, type SVGProps } from 'react';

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
const LOOP = { repeatCount: 'indefinite' } as const;

/** The needle swings and settles: 0.2–2.65 s. */
export const COMPASS_TIMES = [0.2, 2.65] as const;

export const CompassSettleIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function CompassSettleIcon(props, ref) {
  return (
    <svg ref={ref} {...svgBase} {...props}>
      <g>
        <animateTransform attributeName="transform" type="translate" dur="3s" {...LOOP} keyTimes="0;0.067;0.107;0.153;0.207;1" values="0 0;0 0;-1 0;.7 0;0 0;0 0" calcMode="spline" keySplines="0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1" />
        <path d="M1.5 7.5C1.5 4.186 4.186 1.5 7.5 1.5C10.814 1.5 13.5 4.186 13.5 7.5C13.5 10.814 10.814 13.5 7.5 13.5C4.186 13.5 1.5 10.814 1.5 7.5Z" />
        <g>
          <animateTransform attributeName="transform" type="rotate" dur="3s" {...LOOP} keyTimes="0;0.073;0.167;0.287;0.407;0.527;0.647;0.753;0.84;1" values="0 7.5 7.5;0 7.5 7.5;118 7.5 7.5;-66 7.5 7.5;40 7.5 7.5;-23 7.5 7.5;12 7.5 7.5;-4.5 7.5 7.5;0 7.5 7.5;0 7.5 7.5" calcMode="spline" keySplines="0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1" />
          <path fill="currentColor" stroke="none" d="M10.5 4.5L9 9L4.5 10.5L6 6L10.5 4.5Z" />
        </g>
      </g>
    </svg>
  );
});

/** The first step fires a dot and the next one unfolds from it: 0.2–2.1 s. */
export const WORKFLOW_TIMES = [0.2, 2.1] as const;

const BOX_A = 'M4.5 2.5L6 2.5C6.276 2.5 6.5 2.724 6.5 3L6.5 6C6.5 6.276 6.276 6.5 6 6.5L3 6.5C2.724 6.5 2.5 6.276 2.5 6L2.5 3C2.5 2.724 2.724 2.5 3 2.5L4.5 2.5Z';
const BOX_A_IN = 'M4.5 2.94L5.67 2.94C5.885 2.94 6.06 3.115 6.06 3.33L6.06 5.67C6.06 5.885 5.885 6.06 5.67 6.06L3.33 6.06C3.115 6.06 2.94 5.885 2.94 5.67L2.94 3.33C2.94 3.115 3.115 2.94 3.33 2.94L4.5 2.94Z';
const BOX_A_OUT = 'M4.5 2.26L6.18 2.26C6.489 2.26 6.74 2.511 6.74 2.82L6.74 6.18C6.74 6.489 6.489 6.74 6.18 6.74L2.82 6.74C2.511 6.74 2.26 6.489 2.26 6.18L2.26 2.82C2.26 2.511 2.511 2.26 2.82 2.26L4.5 2.26Z';
const BOX_B = 'M11.5 9.5L13 9.5C13.276 9.5 13.5 9.724 13.5 10L13.5 13C13.5 13.276 13.276 13.5 13 13.5L10 13.5C9.724 13.5 9.5 13.276 9.5 13L9.5 10C9.5 9.724 9.724 9.5 10 9.5L11.5 9.5Z';
const BOX_B_DOT = 'M9.54 11.46L9.57 11.46C9.576 11.46 9.58 11.464 9.58 11.47L9.58 11.53C9.58 11.536 9.576 11.54 9.57 11.54L9.51 11.54C9.504 11.54 9.5 11.536 9.5 11.53L9.5 11.47C9.5 11.464 9.504 11.46 9.51 11.46L9.54 11.46Z';
const BOX_B_OUT = 'M11.86 9.14L13.63 9.14C13.956 9.14 14.22 9.404 14.22 9.73L14.22 13.27C14.22 13.596 13.956 13.86 13.63 13.86L10.09 13.86C9.764 13.86 9.5 13.596 9.5 13.27L9.5 9.73C9.5 9.404 9.764 9.14 10.09 9.14L11.86 9.14Z';
const LINK = 'M4.5 6.5L4.5 10C4.5 10.828 5.172 11.5 6 11.5L9.5 11.5';

export const WorkflowNextIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function WorkflowNextIcon(props, ref) {
  return (
    <svg ref={ref} {...svgBase} {...props}>
      <path d={BOX_A}>
        <animate attributeName="d" dur="2.8s" {...LOOP} keyTimes="0;0.304;0.357;0.414;0.486;1" values={[BOX_A, BOX_A, BOX_A_IN, BOX_A_OUT, BOX_A, BOX_A].join(';')} calcMode="spline" keySplines="0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1" />
      </path>
      <path d={BOX_B}>
        <animate attributeName="d" dur="2.8s" {...LOOP} keyTimes="0;0.089;0.179;0.579;0.65;0.721;1" values={[BOX_B, BOX_B, BOX_B_DOT, BOX_B_DOT, BOX_B_OUT, BOX_B, BOX_B].join(';')} calcMode="spline" keySplines="0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1" />
        <animate attributeName="visibility" calcMode="discrete" dur="2.8s" {...LOOP} keyTimes="0;0.179;0.579" values="visible;hidden;visible" />
      </path>
      <path d={LINK} pathLength="1">
        <animate attributeName="stroke-dasharray" dur="2.8s" {...LOOP} keyTimes="0;0.15;0.279;0.375;0.579;1" values="1.05 2;1.05 2;0 2;0 2;1.05 2;1.05 2" calcMode="spline" keySplines="0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1" />
        <animate attributeName="visibility" calcMode="discrete" dur="2.8s" {...LOOP} keyTimes="0;0.279;0.375" values="visible;hidden;visible" />
      </path>
      <circle r="1" fill="currentColor" stroke="none" visibility="hidden">
        <animateMotion path={LINK} dur="2.8s" {...LOOP} keyTimes="0;0.375;0.579;1" keyPoints="0;0;1;1" calcMode="spline" keySplines="0 0 1 1;.6 0 .25 1;0 0 1 1" />
        <animate attributeName="visibility" calcMode="discrete" dur="2.8s" {...LOOP} keyTimes="0;0.375;0.593" values="hidden;visible;hidden" />
      </circle>
    </svg>
  );
});

/** Two waves of sound reach the microphone and the sparkle comes back: 0.2–1.6 s. */
export const MIC_SPARKLE_TIMES = [0.2, 1.6] as const;

const MIC_KEYS = '0;0.089;0.098;0.107;0.116;0.125;0.134;0.143;0.152;0.161;0.393;0.402;0.411;0.419;0.428;0.437;0.446;0.455;0.463;0.472;0.481;0.49;0.499;0.508;0.516;0.525;0.534;0.543;1';
const WAVE_L = 'M2.932 1.466A5 5 0 0 0 2.932 5.534';
const WAVE_L_IN = 'M4.485 2.158A3.3 3.3 0 0 0 4.485 4.842';
const WAVE_R = 'M12.068 1.466A5 5 0 0 1 12.068 5.534';
const WAVE_R_IN = 'M10.515 2.158A3.3 3.3 0 0 1 10.515 4.842';
const WAVES: Array<[string, string, string, string]> = [
  [WAVE_L, WAVE_L_IN, '0.161', '0.275'],
  [WAVE_R, WAVE_R_IN, '0.161', '0.275'],
  [WAVE_L, WAVE_L_IN, '0.243', '0.357'],
  [WAVE_R, WAVE_R_IN, '0.243', '0.357'],
];

export const MicSparkleListenIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function MicSparkleListenIcon(props, ref) {
  return (
    <svg ref={ref} {...svgBase} {...props}>
      <path d="M5.5 3.5C5.5 2.395 6.395 1.5 7.5 1.5C8.605 1.5 9.5 2.395 9.5 3.5L9.5 7.5C9.5 8.605 8.605 9.5 7.5 9.5C6.395 9.5 5.5 8.605 5.5 7.5L5.5 3.5Z" />
      <path d="M2.5 6.5L2.5 7.5C2.5 10.261 4.739 12.5 7.5 12.5C10.261 12.5 12.5 10.261 12.5 7.5L12.5 6.5" strokeDasharray="7.452 19.69">
        <animate attributeName="stroke-dasharray" dur="2.8s" {...LOOP} keyTimes={MIC_KEYS} values="7.452 19.69;7.453 19.69;7.733 19.69;8.407 19.69;8.926 19.69;9.428 19.69;9.938 19.69;17.69 19.69;17.69 19.69;17.69 19.69;17.69 19.69;17.69 19.69;17.69 19.69;17.69 19.69;17.69 19.69;8.922 19.69;9.125 19.69;9.222 19.69;9.28 19.69;9.315 19.69;9.33 19.69;9.325 19.69;9.262 19.69;9.125 19.69;8.889 19.69;8.521 19.69;7.959 19.69;7.453 19.69;7.452 19.69" />
      </path>
      <path d="M7.5 12.5L7.5 14.5" strokeDasharray="0 4" visibility="hidden">
        <animate attributeName="stroke-dasharray" dur="2.8s" {...LOOP} keyTimes={MIC_KEYS} values="0 4;0 4;0 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;0 4;0 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;2 4;0 4;0 4;0 4" />
        <animate attributeName="visibility" calcMode="discrete" dur="2.8s" {...LOOP} keyTimes="0;0.098;0.419;0.428;0.534" values="hidden;visible;hidden;visible;hidden" />
      </path>
      {WAVES.map(([from, to, start, end]) => (
        <path key={from + start} d={from} visibility="hidden">
          <animate attributeName="d" dur="2.8s" {...LOOP} keyTimes={`0;${start};${end};1`} values={[from, from, to, to].join(';')} calcMode="spline" keySplines="0 0 1 1;.6 0 .9 .4;0 0 1 1" />
          <animate attributeName="visibility" calcMode="discrete" dur="2.8s" {...LOOP} keyTimes={`0;${start};${end}`} values="hidden;visible;hidden" />
        </path>
      ))}
      <g transform="translate(11.5 11.5)">
        <g>
          <animateTransform attributeName="transform" type="scale" dur="2.8s" {...LOOP} keyTimes="0;0.089;0.161;0.393;0.464;1" values="1;1;0;0;1;1" calcMode="spline" keySplines="0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1" />
          <animate attributeName="visibility" calcMode="discrete" dur="2.8s" {...LOOP} keyTimes="0;0.161;0.393" values="visible;hidden;visible" />
          <g>
            <animateTransform attributeName="transform" type="rotate" dur="2.8s" {...LOOP} keyTimes="0;0.089;0.161;0.393;0.486;0.543;1" values="0;0;45;-90;12;0;0" calcMode="spline" keySplines="0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1" />
            <g transform="translate(-11.5 -11.5)">
              <path fill="currentColor" stroke="none" d="M16 11.5C13 12 12 13 11.5 16C11 13 10 12 7 11.5C10 11 11 10 11.5 7C12 10 13 11 16 11.5Z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
});

/** A second brick clicks onto the first and is pulled off again: 0.25–2.3 s. */
export const TOY_BRICK_TIMES = [0.25, 2.3] as const;

const BRICK = 'M8 5.5L13 5.5C13.828 5.5 14.5 6.172 14.5 7L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 7C1.5 6.172 2.172 5.5 3 5.5L8 5.5Z';
const STUDS = ['M3.5 5.5L3.5 2.5L6.5 2.5L6.5 5.5', 'M9.5 5.5L9.5 2.5L12.5 2.5L12.5 5.5'];
/* The clip follows the falling brick and hides the lower studs. */
const CLIP_KEYS = '0;0.1;0.107;0.113;0.12;0.127;0.133;0.14;0.147;0.153;0.16;0.167;0.173;0.18;0.187;0.193;0.2;0.207;0.213;0.22;0.227;0.233;0.24;0.247;0.253;0.26;0.267;0.273;0.28;0.287;0.293;0.3;0.307;0.313;0.32;0.327;0.333;0.34;0.347;0.353;0.52;0.527;0.533;0.54;0.547;0.553;0.56;0.567;0.573;0.58;0.587;0.593;0.6;0.607;0.613;0.62;0.627;0.633;0.64;0.647;0.653;0.66;0.667;0.673;0.68;0.687;0.693;0.7;0.707;0.713;0.72;0.727;0.733;1';
const CLIP_Y = '-2.5;-2.5;-1.083;.142;1.129;1.898;2.492;2.956;3.323;3.617;3.856;4.051;4.212;4.346;4.457;4.549;4.626;4.69;4.742;4.785;4.819;4.846;4.867;4.882;4.892;4.898;4.9;4.91;4.944;5.016;5.154;5.5;5.766;5.798;5.796;5.763;5.704;5.632;5.564;5.517;5.5;5.5;5.5;5.329;5.23;5.177;5.146;5.127;5.115;5.107;5.103;5.101;5.1;3.309;1.849;.762;-.027;-.606;-1.039;-1.371;-1.628;-1.83;-1.99;-2.118;-2.219;-2.299;-2.361;-2.409;-2.445;-2.471;-2.488;-2.497;-2.5;-2.5';

function BrickGive() {
  return (
    <animateTransform attributeName="transform" type="translate" dur="3s" {...LOOP} keyTimes="0;0.3;0.317;0.36;0.533;0.6;0.623;0.657;1" values="0 0;0 0;0 .3;0 0;0 0;0 -.4;0 .15;0 0;0 0" calcMode="spline" keySplines="0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1" />
  );
}

export const ToyBrickStackIcon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function ToyBrickStackIcon(props, ref) {
  const clip = `${useId().replace(/\W/g, '')}stud`;
  return (
    <svg ref={ref} {...svgBase} {...props}>
      <clipPath id={clip}>
        <rect x="-2" y="-2.5" width="20" height="20">
          <animate attributeName="y" dur="3s" {...LOOP} keyTimes={CLIP_KEYS} values={CLIP_Y} />
        </rect>
      </clipPath>
      <g>
        <BrickGive />
        <path d={BRICK} />
      </g>
      <g clipPath={`url(#${clip})`}>
        <g>
          <BrickGive />
          {STUDS.map((d) => <path key={d} d={d} />)}
        </g>
      </g>
      <g visibility="hidden">
        <animateTransform attributeName="transform" type="translate" dur="3s" {...LOOP} keyTimes="0;0.1;0.267;0.3;0.317;0.36;0.533;0.6;0.733;1" values="0 -16;0 -16;0 -8.6;0 -8;0 -7.7;0 -8;0 -8;0 -8.4;0 -16;0 -16" calcMode="spline" keySplines="0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.15 .75 .25 1;0 0 1 1" />
        <animate attributeName="visibility" calcMode="discrete" dur="3s" {...LOOP} keyTimes="0;0.1;0.733" values="hidden;visible;hidden" />
        <path d={BRICK} />
        {STUDS.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  );
});
