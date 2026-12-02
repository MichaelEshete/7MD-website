import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { HeaderLogo } from './Logo.jsx';
import Icon from './Icon.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { btnClass } from './ui.jsx';
import { MAIN_NAV, PAGES } from '../content/plan.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btn = useRef(null);
  const drawer = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { setScrolled(window.scrollY > 8); ticking = false; });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    drawer.current?.querySelector('a')?.focus();
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const onClick = (e) => { if (!drawer.current?.contains(e.target) && !btn.current?.contains(e.target)) setOpen(false); };
    const onResize = () => { if (window.innerWidth > 900) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const navLink = ({ isActive }) =>
    `rounded-sm px-3 py-2 text-[.92rem] font-semibold no-underline hover:bg-cotton-2 hover:text-ink ${isActive ? 'text-ink shadow-[inset_0_-3px_0_var(--color-ochre)]' : 'text-muted'}`;

  return (
    <header className={`no-print sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur-sm transition-shadow duration-300 [view-transition-name:site-top] ${scrolled ? 'shadow-[0_6px_18px_rgba(34,57,45,.1)]' : ''}`}>
      <div className="bg-tibeb h-2.5" />
      <div className="wrap flex min-h-[72px] items-center gap-3 md:gap-7">
        {/* the logo builds itself again on every page change */}
        <HeaderLogo key={pathname} />
        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Main">
          {MAIN_NAV.map((l) => <NavLink key={l.to} to={l.to} end className={navLink}>{l.label}</NavLink>)}
          <ThemeToggle className="ml-1" />
          <a className={`${btnClass('primary', true)} ml-1.5`} href="#contact">Start a conversation</a>
        </nav>
        <div className="ml-auto flex items-center gap-2 md:hidden">
          <a className={`${btnClass('primary', true)} px-3.5 py-[9px]`} href="#contact">Contact</a>
          <button
            ref={btn}
            type="button"
            aria-expanded={open}
            aria-controls="drawer"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center gap-2 rounded-sm border-[1.5px] border-forest-ink px-3.5 py-[9px] text-[.92rem] font-bold text-forest-ink"
          >
            <Icon name="menu" className="size-[18px]" />Menu
          </button>
        </div>
      </div>
      <nav id="drawer" ref={drawer} aria-label="All pages" className={`border-t border-line bg-paper md:hidden ${open ? 'block' : 'hidden'}`}>
        <ul className="wrap grid pt-2 pb-5">
          {PAGES.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end className={({ isActive }) => `block border-b border-line py-3 font-semibold no-underline ${isActive ? 'text-green-ink' : ''}`}>
                {l.label}
              </NavLink>
            </li>
          ))}
          <li><ThemeToggle withLabel /></li>
        </ul>
      </nav>
    </header>
  );
}
