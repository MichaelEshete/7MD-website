import { useId } from 'react';
import { Link } from 'react-router';
import { TILET, TOWERS } from '../lib/marks.js';

/** The skyline mark (logo concept 02): six towers over a green arc, one carrying a tilet panel. */
export function Mark({ className = '' }) {
  const id = useId().replace(/:/g, '');
  const pid = `tilet-${id}`;
  return (
    <svg className={`w-auto flex-none ${className}`} viewBox="0 0 100 106" aria-hidden="true">
      <defs>
        <pattern id={pid} patternUnits="userSpaceOnUse" x="39.4" y="6" width="11.4" height="12.2" viewBox="0 0 15 16">
          {TILET.map((p, i) => <path key={i} fill={p.fill} d={p.d} />)}
        </pattern>
      </defs>
      {TOWERS.map((t) => (
        <path key={t.cls} className={t.cls} fill={t.fill.startsWith('url(') ? `url(#${pid})` : t.fill} d={t.d} />
      ))}
      <path className="mk-arc" fill="#2a5c3a" d="M1.7 102.5Q50 91 98.3 102.5Q50 100.6 1.7 102.5z" />
    </svg>
  );
}

/** Live-text wordmark: the 7 navy, the M green, the D gold. `onDark` switches to the footer palette. */
export function Wordmark({ onDark = false }) {
  return (
    <span className="flex flex-col leading-none">
      <span className="font-display text-[1.6rem] font-extrabold leading-[.95] tracking-[-.01em]">
        <b className={onDark ? 'text-on-forest' : 'text-navy dark:text-on-forest'}>7</b>
        <b className={onDark ? 'text-logo-green-light' : 'text-logo-green dark:text-logo-green-light'}>M</b>
        <b className={onDark ? 'text-ochre' : 'text-logo-gold dark:text-ochre'}>D</b>
      </span>
      <span className={`mt-1 text-[.6rem] font-semibold uppercase leading-none tracking-[.34em] ${onDark ? 'text-on-forest-2' : 'text-navy dark:text-on-forest-2'}`}>
        Corporation
      </span>
    </span>
  );
}

export function HeaderLogo() {
  return (
    <Link to="/" className="logo-anim flex flex-none items-center gap-3 no-underline" aria-label="7MD Corporation, home">
      {/* in dark mode the mark sits on a light tile, as in the footer */}
      <span className="inline-flex dark:rounded-sm dark:bg-tile dark:px-1.5 dark:py-1">
        <Mark className="h-11 sm:h-[52px]" />
      </span>
      <Wordmark />
    </Link>
  );
}
