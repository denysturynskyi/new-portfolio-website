'use client';
import { useEffect, useRef } from 'react';
import {
  ARROW_UP_RIGHT_TIMES,
  ArrowUpRightClimbIcon,
  CHEVRONS_DOWN_UP_TIMES,
  ChevronsDownUpClapIcon,
  MAIL_TIMES,
  MailReceiveIcon,
  playRange,
  restAt,
} from './animated-icons';

const ICONS = {
  'arrow-up-right': [ArrowUpRightClimbIcon, ARROW_UP_RIGHT_TIMES],
  mail: [MailReceiveIcon, MAIL_TIMES],
  'chevrons-down-up': [ChevronsDownUpClapIcon, CHEVRONS_DOWN_UP_TIMES],
} as const;

/** An animated icon that plays once when its closest `trigger` ancestor is hovered or focused. */
export function HoverIcon({
  name,
  trigger,
  className,
}: {
  name: keyof typeof ICONS;
  trigger: string;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [Icon, times] = ICONS[name];

  useEffect(() => {
    const svg = ref.current;
    restAt(svg, 0);
    const host = svg?.closest(trigger);
    if (!host) return;
    const play = () => playRange(svg, times, 0);
    host.addEventListener('pointerenter', play);
    host.addEventListener('focusin', play);
    return () => {
      host.removeEventListener('pointerenter', play);
      host.removeEventListener('focusin', play);
    };
  }, [trigger, times]);

  return <Icon ref={ref} className={className} />;
}
