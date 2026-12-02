import { useEffect, useLayoutEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Contact from './Contact.jsx';
import Icon from './Icon.jsx';
import PageLoader from './PageLoader.jsx';
import useWovenReveals from '../lib/useWovenReveals.js';
import PAGES from '../../../shared/pages.json';

/** The contact form closes every plan page; "thanks" and "not found" end without it. */
const withContact = (pathname) => Boolean(PAGES[pathname] && !PAGES[pathname].unlisted);

function usePageMeta(pathname) {
  useEffect(() => {
    const meta = PAGES[pathname] || PAGES['404'];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [pathname]);
}

/** New page: start at the top, or at the #anchor the link points to. */
function useScrollOnNavigate({ pathname, hash, key }) {
  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);
}

function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a
      href="#main"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={`no-print fixed right-3.5 bottom-3.5 z-15 grid size-12 place-items-center rounded-full bg-forest text-on-forest shadow-[0_6px_16px_rgba(34,57,45,.3)] transition-[opacity,transform] duration-300 ease-loom sm:right-5 sm:bottom-5 ${show ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
    >
      <Icon name="arrow" className="size-6 -rotate-90" />
    </a>
  );
}

export function SkipLink() {
  return (
    <a href="#main" className="absolute top-2 -left-[999px] z-50 bg-forest px-4 py-2.5 text-on-forest focus:left-2">
      Skip to content
    </a>
  );
}

export default function Layout() {
  const location = useLocation();
  usePageMeta(location.pathname);
  useScrollOnNavigate(location);
  useWovenReveals(location.pathname);

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="block outline-none">
        <Outlet />
      </main>
      {withContact(location.pathname) && <Contact />}
      <Footer />
      <ToTop />
      <PageLoader pathname={location.pathname} />
    </>
  );
}
