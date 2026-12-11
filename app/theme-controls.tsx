'use client';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { playRange, restAt, SUN_MOON_TIMES, SunMoonIcon } from './animated-icons';

type Theme = 'light' | 'dark';

function subscribeToTheme(listener: () => void) {
  window.addEventListener('portfolio-theme-change', listener);
  return () => window.removeEventListener('portfolio-theme-change', listener);
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function ThemeControls() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => 'light');
  const iconRef = useRef<SVGSVGElement>(null);

  // Rest on the current theme's drawing: moon in light theme, sun in dark theme.
  useEffect(() => {
    restAt(iconRef.current, getTheme() === 'light' ? SUN_MOON_TIMES.hold : 0);
  }, []);

  function selectTheme(value: Theme) {
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem('portfolio-theme', value);
    } catch {
      /* Theme still works when browser storage is unavailable. */
    }
    window.dispatchEvent(new Event('portfolio-theme-change'));
  }
  return (
    <fieldset className="theme-controls" aria-label="Color theme">
      <button
        className="theme-button"
        type="button"
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        onClick={() => {
          const next = theme === 'light' ? 'dark' : 'light';
          // Light theme shows the moon (switch to dark); dark theme shows the sun.
          if (next === 'dark') playRange(iconRef.current, SUN_MOON_TIMES.off, 0);
          else playRange(iconRef.current, SUN_MOON_TIMES.on, SUN_MOON_TIMES.hold);
          selectTheme(next);
        }}
      >
        <SunMoonIcon ref={iconRef} className="icon theme-icon" />
      </button>
    </fieldset>
  );
}
