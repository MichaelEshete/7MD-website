import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

const KEY = '7md-theme';
const current = () => document.documentElement.getAttribute('data-theme') === 'dark';

function apply(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
}

/** Light/dark switch. Follows the system setting until the visitor picks one; the choice is remembered. */
export default function ThemeToggle({ className = '', withLabel = false }) {
  const [dark, setDark] = useState(current);

  // While the visitor has not chosen, keep following the system setting.
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      let saved = null;
      try { saved = localStorage.getItem(KEY); } catch { /* storage blocked */ }
      if (!saved) { apply(e.matches); setDark(e.matches); }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  function toggle() {
    const next = !dark;
    apply(next);
    setDark(next);
    try { localStorage.setItem(KEY, next ? 'dark' : 'light'); } catch { /* storage blocked: applies for this visit */ }
  }

  if (withLabel) {
    return (
      <button type="button" onClick={toggle} className={`flex w-full items-center gap-3 py-3 text-left font-semibold ${className}`}>
        <Icon name={dark ? 'sun' : 'moon'} className="size-5 text-muted" />
        {dark ? 'Light theme' : 'Dark theme'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
      className={`grid size-11 flex-none place-items-center rounded-sm text-muted hover:bg-cotton-2 hover:text-ink ${className}`}
    >
      <Icon name={dark ? 'sun' : 'moon'} className="size-5" />
    </button>
  );
}
