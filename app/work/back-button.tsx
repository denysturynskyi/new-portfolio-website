'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ARROW_LEFT_TIMES, ArrowLeftWhipIcon, playRange, restAt } from '../animated-icons';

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
      onPointerEnter={() => playRange(iconRef.current, ARROW_LEFT_TIMES, 0)}
      onFocus={() => playRange(iconRef.current, ARROW_LEFT_TIMES, 0)}
    >
      <ArrowLeftWhipIcon ref={iconRef} className="back-icon" />
    </Link>
  );
}
