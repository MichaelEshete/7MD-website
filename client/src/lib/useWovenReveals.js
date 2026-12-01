import { useEffect } from 'react';
import { reduceMotion } from './motion.js';

/**
 * Woven reveals: elements marked data-reveal="rv | rv-band | rv-w | rv-list" fade or weave in as they
 * scroll into view. Only content that starts below the fold is hidden, so nothing visible on load flickers.
 */
export default function useWovenReveals(key) {
  useEffect(() => {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const vh = window.innerHeight;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    const els = [...document.querySelectorAll('[data-reveal]')];
    for (const el of els) {
      if (el.getBoundingClientRect().top < vh * 0.92) continue;
      el.classList.add(el.dataset.reveal);
      io.observe(el);
    }
    const showAll = () => els.forEach((el) => el.classList.add('in'));
    window.addEventListener('beforeprint', showAll);
    return () => {
      io.disconnect();
      window.removeEventListener('beforeprint', showAll);
      // leave everything visible if the page is re-used
      els.forEach((el) => el.classList.remove('rv', 'rv-band', 'rv-w', 'rv-list', 'in'));
    };
  }, [key]);
}
