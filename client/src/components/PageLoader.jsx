import { useEffect, useRef, useState } from 'react';
import { Mark, Wordmark } from './Logo.jsx';
import { reduceMotion } from '../lib/motion.js';

const SHOW_MS = 650;
const FADE_MS = 350;

/**
 * Between pages: the logo builds itself (towers rise, the arc weaves) over a running thread,
 * then the new page fades in underneath. Skipped for visitors who ask for less motion.
 */
export default function PageLoader({ pathname }) {
  const prev = useRef(pathname);
  const [phase, setPhase] = useState('off'); // on → leaving → off
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    if (reduceMotion) return;
    setRun((n) => n + 1);
    setPhase('on');
    const t1 = setTimeout(() => setPhase('leaving'), SHOW_MS);
    const t2 = setTimeout(() => setPhase('off'), SHOW_MS + FADE_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pathname]);

  if (phase === 'off') return null;
  return (
    <div
      aria-hidden="true"
      className={`no-print fixed inset-0 z-40 grid place-items-center bg-cotton transition-opacity duration-350 ease-loom ${phase === 'leaving' ? 'opacity-0' : 'opacity-100'}`}
    >
      <div key={run} className="logo-anim page-loader flex flex-col items-center gap-10">
        <span className="flex origin-center scale-125 items-center gap-3 sm:scale-150">
          <span className="inline-flex dark:rounded-sm dark:bg-tile dark:px-1.5 dark:py-1">
            <Mark className="h-14" />
          </span>
          <Wordmark />
        </span>
        <span className="loader-thread" />
      </div>
    </div>
  );
}
