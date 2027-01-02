'use client';
import { useEffect, useRef } from 'react';
import {
  APPS_TIMES,
  AppsGatherIcon,
  ColumnsGatherIcon,
  PANORAMA_TIMES,
  PanoramaPanIcon,
  ARROW_DOWN_TIMES,
  ARROW_UP_TIMES,
  ArrowUpFlapIcon,
  ARROW_UP_RIGHT_TIMES,
  BACK_ARROW_TIMES,
  ArrowDownBungeeIcon,
  ArrowUpRightClimbIcon,
  CHEVRONS_DOWN_UP_TIMES,
  CHEVRONS_UP_DOWN_TIMES,
  ChevronsDownUpClapIcon,
  ChevronsUpDownPushIcon,
  FORWARD_TIMES,
  ForwardRelayIcon,
  MAIL_TIMES,
  MailReceiveIcon,
  playRange,
  ReplyCastIcon,
  restAt,
  SPARKLES_TIMES,
  SparklesSparkIcon,
} from './animated-icons';
import {
  COMPASS_TIMES,
  CompassSettleIcon,
  MIC_SPARKLE_TIMES,
  MicSparkleListenIcon,
  TOY_BRICK_TIMES,
  ToyBrickStackIcon,
  WORKFLOW_TIMES,
  WorkflowNextIcon,
} from './outcome-icons';

const ICONS = {
  'arrow-up-right': [ArrowUpRightClimbIcon, ARROW_UP_RIGHT_TIMES],
  mail: [MailReceiveIcon, MAIL_TIMES],
  'chevrons-down-up': [ChevronsDownUpClapIcon, CHEVRONS_DOWN_UP_TIMES],
  'chevrons-up-down': [ChevronsUpDownPushIcon, CHEVRONS_UP_DOWN_TIMES],
  'arrow-down': [ArrowDownBungeeIcon, ARROW_DOWN_TIMES],
  forward: [ForwardRelayIcon, FORWARD_TIMES],
  reply: [ReplyCastIcon, BACK_ARROW_TIMES],
  sparkles: [SparklesSparkIcon, SPARKLES_TIMES],
  'arrow-up': [ArrowUpFlapIcon, ARROW_UP_TIMES],
  apps: [AppsGatherIcon, APPS_TIMES],
  columns: [ColumnsGatherIcon, APPS_TIMES],
  panorama: [PanoramaPanIcon, PANORAMA_TIMES],
  compass: [CompassSettleIcon, COMPASS_TIMES],
  workflow: [WorkflowNextIcon, WORKFLOW_TIMES],
  'mic-sparkle': [MicSparkleListenIcon, MIC_SPARKLE_TIMES],
  'toy-brick': [ToyBrickStackIcon, TOY_BRICK_TIMES],
} as const;

export type HoverIconName = keyof typeof ICONS;

/** An animated icon that plays once when its closest `trigger` ancestor is hovered or gets keyboard
    focus. The active tab and the current page's link stay still. With `onView` it also plays once,
    that many ms after it scrolls into view (phones have no hover). */
export function HoverIcon({
  name,
  trigger,
  className,
  onView,
}: {
  name: HoverIconName;
  trigger: string;
  className?: string;
  onView?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [Icon, times] = ICONS[name];

  useEffect(() => {
    const svg = ref.current;
    restAt(svg, 0);
    const host = svg?.closest(trigger);
    if (!host) return;
    const play = (e: Event) => {
      if (host.matches('[aria-selected="true"], [aria-current]')) return;
      if (e.type === 'focusin' && !(e.target as Element).matches(':focus-visible')) return;
      playRange(svg, times, 0);
    };
    host.addEventListener('pointerenter', play);
    host.addEventListener('focusin', play);
    let timer = 0;
    let seen: IntersectionObserver | undefined;
    if (svg && onView !== undefined && 'IntersectionObserver' in window) {
      seen = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          seen?.disconnect();
          timer = window.setTimeout(() => playRange(svg, times, 0), onView);
        },
        { rootMargin: '0px 0px -15% 0px' },
      );
      seen.observe(svg);
    }
    return () => {
      window.clearTimeout(timer);
      seen?.disconnect();
      host.removeEventListener('pointerenter', play);
      host.removeEventListener('focusin', play);
    };
  }, [trigger, times, onView]);

  return <Icon ref={ref} className={className} />;
}
