'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { BACK_ARROW_TIMES, ReplyCastIcon, playRange, restAt } from '../animated-icons';

export function BackButton() {
  const iconRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    restAt(iconRef.current, 0);
  }, []);

  return (
    <Link
      className="back-button"
      href="/"
      aria-label="Back to portfolio homepage"
      onPointerEnter={() => playRange(iconRef.current, BACK_ARROW_TIMES, 0)}
      onFocus={() => playRange(iconRef.current, BACK_ARROW_TIMES, 0)}
    >
      <ReplyCastIcon ref={iconRef} className="back-icon" />
    </Link>
  );
}
