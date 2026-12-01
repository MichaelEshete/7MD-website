import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import Icon from './Icon.jsx';
import { ALLOCATION, ART, PAGES, PHASES, SECTORS } from '../content/plan.js';
import { reduceMotion } from '../lib/motion.js';

/* ------------------------------------------------------------------ art */

export function Art({ name, className = '', eager = false }) {
  const [src, alt] = ART[name];
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`size-full object-cover ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ page head */

export function Crumb() {
  return (
    <Link to="/" className="inline-flex items-center gap-2 self-start text-[.92rem] font-semibold text-muted no-underline hover:text-ink">
      <Icon name="arrow" className="size-4 rotate-180" />Back to overview
    </Link>
  );
}

/**
 * Section-page head: text on the left, an illustration (art) or a custom panel (aside) on the right.
 * On phones the illustration moves above the text; a custom panel stays below.
 */
export function PageHead({ title, lead, where, art, aside, children, crumb = true }) {
  return (
    <section className="pt-[clamp(32px,5vw,64px)] pb-[clamp(48px,6vw,80px)]">
      <div className="wrap grid grid-cols-1 items-center gap-[clamp(32px,5vw,72px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-[22px]">
          {crumb && <Crumb />}
          <h1 className="text-h1-page">{title}</h1>
          {lead && <p className="text-lead max-w-[56ch] text-muted">{lead}</p>}
          {where && <p className="text-[.92rem] font-semibold text-ochre-ink">{where}</p>}
          {children}
        </div>
        {art && (
          <div className="tibeb-hem relative -order-1 aspect-[16/8] overflow-hidden bg-cotton-2 md:order-none md:aspect-[3/2]">
            <Art name={art} eager />
          </div>
        )}
        {aside}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ previous / next */

export function PrevNext() {
  const { pathname } = useLocation();
  const i = PAGES.findIndex((p) => p.to === pathname);
  if (i < 0) return null;
  const prev = PAGES[(i - 1 + PAGES.length) % PAGES.length];
  const next = PAGES[(i + 1) % PAGES.length];
  const link = 'group flex flex-col gap-0.5 font-display text-[1.05rem] font-bold no-underline sm:text-[1.2rem]';
  const small = 'font-sans text-[.85rem] font-semibold text-muted';
  return (
    <nav aria-label="Page sequence" className="mt-[clamp(56px,7vw,96px)] flex flex-wrap justify-between gap-4 border-t border-line pt-10">
      <Link to={prev.to} className={link}>
        <small className={small}>Previous</small>
        <span className="inline-flex items-center gap-2 group-hover:underline"><Icon name="arrow" className="size-5 rotate-180" />{prev.label}</span>
      </Link>
      <Link to={next.to} className={`${link} ml-auto text-right`}>
        <small className={small}>Next</small>
        <span className="inline-flex items-center gap-2 group-hover:underline">{next.label}<Icon name="arrow" className="size-5" /></span>
      </Link>
    </nav>
  );
}

/* ------------------------------------------------------------------ the loom (home hero) */

function Shuttle({ style }) {
  return (
    <svg className="shuttle" style={style} viewBox="0 0 54 14" aria-hidden="true">
      <path d="M2 7Q12 1 27 1T52 7Q42 13 27 13T2 7z" fill="#6e4a2c" />
      <rect x="18" y="4" width="18" height="6" rx="2" fill="#c39a4b" />
    </svg>
  );
}

export function Loom() {
  const loom = useRef(null);
  const passes = useRef([]);
  const [shuttles, setShuttles] = useState([]);
  const [weave, setWeave] = useState(false);
  const DELAYS = [0.25, 0.9];

  // The shuttle carries each woven pass across: place one on the centre line of each woven band.
  useLayoutEffect(() => {
    if (!reduceMotion && loom.current) {
      const run = loom.current.offsetWidth + 60;
      setShuttles(PHASES.filter((p) => p.woven).map((p, i) => {
        const el = passes.current[i];
        return { top: el.offsetTop + el.offsetHeight / 2 - 7, '--run': `${run}px`, animationDelay: `${DELAYS[i]}s` };
      }));
    }
    setWeave(true);
  }, []);

  return (
    <div ref={loom} role="group" aria-label="The four phases of the plan" className={`relative px-3.5 ${weave ? 'weave' : ''}`}>
      <div className="loom-beam" aria-hidden="true" />
      <div className="loom-warp relative flex flex-col gap-3.5 px-[18px] py-[22px]">
        {PHASES.map((p, i) => (
          <Link
            key={p.id}
            to={`/roadmap#${p.id}`}
            ref={p.woven ? (el) => { passes.current[i] = el; } : undefined}
            style={p.woven ? { animationDelay: `${DELAYS[i]}s` } : undefined}
            className={`group relative flex min-h-[92px] flex-col justify-center gap-0.5 overflow-hidden px-[18px] py-[22px] no-underline sm:min-h-[108px] sm:px-[22px] sm:py-[26px] ${
              p.woven
                ? `tibeb-edges pass-woven text-on-forest ${i === 1 ? 'bg-green' : 'bg-forest'}`
                : 'border-[1.5px] border-dashed border-forest-ink/45 text-ink hover:border-forest-ink hover:bg-paper/50'
            }`}
          >
            <span className={p.woven ? '' : '-ml-2 self-start bg-cotton-2 px-2 py-0.5'}>
              <b className="font-display text-[clamp(1.15rem,1.8vw,1.45rem)] leading-[1.15] font-bold tracking-[-.01em]">{p.short}</b>
            </span>
            <Icon name="arrow" className="absolute top-1/2 right-[18px] -mt-2.5 size-5 opacity-70 transition-[transform,opacity] duration-[250ms] ease-loom group-hover:translate-x-1 group-hover:opacity-100" />
          </Link>
        ))}
        {shuttles.map((s, i) => <Shuttle key={i} style={s} />)}
      </div>
      <div className="loom-beam" aria-hidden="true" />
      <p className="mt-3.5 flex flex-col gap-1.5 px-1 text-[.85rem] text-muted sm:flex-row sm:gap-5">
        <span><i className="bg-tibeb mr-2 inline-block h-3 w-[22px] align-[-1px]" />Woven: funded by the initial plan</span>
        <span><i className="bg-warp-dense mr-2 inline-block h-3 w-[22px] border-[1.5px] border-dashed border-forest-ink/50 align-[-1px]" />Warp: later phases</span>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ the seven threads */

const FILTERS = [['all', 'All seven'], ['on', 'Starting first'], ['later', 'Later phase']];

export function Threads() {
  const [filter, setFilter] = useState('all');
  const [woven, setWoven] = useState(reduceMotion);
  const list = useRef(null);

  // The two first threads weave in when the list reaches the viewport.
  useEffect(() => {
    if (woven) return;
    if (!('IntersectionObserver' in window)) { setWoven(true); return; }
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setWoven(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(list.current);
    const t = setTimeout(() => setWoven(true), 4000);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [woven]);

  return (
    <>
      <div role="group" aria-label="Show sectors" className="mb-5 flex w-full overflow-hidden rounded-sm border-[1.5px] border-forest-ink sm:inline-flex sm:w-auto">
        {FILTERS.map(([key, label], i) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={`min-h-11 flex-1 px-1.5 py-2.5 text-[.92rem] font-semibold sm:flex-none sm:px-4 ${i ? 'border-l-[1.5px] border-forest-ink' : ''} ${filter === key ? 'bg-forest text-on-forest' : 'text-forest-ink'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <ol ref={list} data-f={filter} className={`threads grid grid-cols-1 border-t-[1.5px] border-forest-ink sm:grid-cols-4 lg:grid-cols-7 ${woven ? 'in' : ''}`}>
        {SECTORS.map((s) => {
          const picked = (filter === 'on' && s.first) || (filter === 'later' && !s.first);
          const dimmed = filter !== 'all' && !picked;
          const Tag = s.to ? Link : 'div';
          return (
            <li
              key={s.n}
              className={`thread border-line border-b sm:border-r sm:max-lg:nth-[4n]:border-r-0 lg:border-b-0 lg:last:border-r-0 ${s.first ? 'thread-on' : ''} ${picked ? 'bg-ochre/13' : ''}`}
            >
              <Tag
                {...(s.to ? { to: s.to } : {})}
                className={`group grid h-full grid-cols-[56px_minmax(0,1fr)] gap-x-4 gap-y-1 py-[18px] no-underline sm:flex sm:flex-col sm:gap-2.5 sm:px-4 sm:pt-0 sm:pb-6 ${s.to ? 'hover:bg-paper' : ''}`}
              >
                <span aria-hidden="true" className="thread-strip relative row-span-4 min-h-full w-14 sm:min-h-0 sm:-mx-4 sm:mb-2 sm:h-[150px] sm:w-auto" />
                <span className={`font-display text-[1.4rem] leading-none font-extrabold sm:text-[2rem] ${dimmed ? 'text-muted' : s.first ? 'text-madder-ink' : 'text-green-ink'}`}>{s.n}</span>
                <h3 className={`text-[1.05rem] ${dimmed ? 'text-muted' : ''} ${s.to ? 'group-hover:underline' : ''}`}>{s.name}</h3>
                <p className="text-[.92rem] leading-normal text-muted">{s.text}</p>
                <span className={`mt-auto text-[.8rem] font-bold ${s.first ? 'text-ochre-ink' : 'text-muted'}`}>{s.first ? 'Starting first' : 'Later phase'}</span>
              </Tag>
            </li>
          );
        })}
      </ol>
    </>
  );
}

/* ------------------------------------------------------------------ allocation cloth */

const HINT = 'Select an area of the cloth to see its share, amount and purpose. Select it again to see the whole cloth.';

/**
 * The first $1,000,000 as a woven cloth. Select an area to read its share, amount and purpose.
 * Pass `selected`/`onSelect` to share the selection with something else on the page (the capital table).
 */
export function Allocation({ id, compact = false, intro = false, selected, onSelect }) {
  const [own, setOwn] = useState(null);
  const sel = onSelect ? selected : own;
  const pick = (i) => (onSelect || setOwn)(sel === i ? null : i);
  const out = `${id}-out`;
  const cur = sel == null ? null : ALLOCATION[sel];

  return (
    <div id={id}>
      <div data-reveal={intro ? undefined : 'rv-w'} className="tibeb-edges py-[30px] [--edge:16px]">
        <div
          role="group"
          aria-label="Allocation of the first $1,000,000. Select an area for details."
          data-weave
          className={`mt-2 flex h-[110px] gap-[3px] sm:h-[132px] ${sel != null ? 'has-sel' : ''} ${intro ? 'cloth-intro' : ''}`}
        >
          {ALLOCATION.map((a, i) => (
            <button
              key={a.key}
              type="button"
              style={{ flex: a.pct }}
              aria-pressed={sel === i}
              aria-controls={out}
              aria-label={`${a.name}: ${a.pct}%, ${a.amount}`}
              onClick={() => pick(i)}
              className={`cloth-cell relative flex min-w-0 flex-col justify-end text-left text-[.8rem] font-semibold focus-visible:-outline-offset-3 focus-visible:outline-on-forest sm:text-[.92rem] ${a.bg} ${a.fg} ${a.pct < 10 ? 'p-0' : 'px-2 py-2.5 sm:px-4 sm:py-3.5'} ${sel === i ? 'shadow-[inset_0_0_0_3px_var(--color-on-forest)]' : ''}`}
            >
              {a.pct >= 10 && (
                <>
                  <b className="font-display text-[clamp(1.4rem,3vw,2.4rem)] leading-none font-extrabold tracking-[-.03em]">{a.pct}%</b>
                  <span className="hidden sm:block">{a.name}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
      <div role="group" aria-label="Allocation areas" className={`mt-[18px] flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-2 ${compact ? 'text-[.85rem] sm:gap-x-[18px] sm:gap-y-1.5' : 'text-[.92rem]'}`}>
        {ALLOCATION.map((a, i) => (
          <button
            key={a.key}
            type="button"
            aria-pressed={sel === i}
            aria-controls={out}
            onClick={() => pick(i)}
            className={`inline-flex min-h-11 items-center gap-2 border-b-2 py-2.5 text-ink sm:min-h-0 sm:py-1.5 ${sel === i ? 'border-ochre font-bold' : 'border-transparent'}`}
          >
            <i className={`inline-block size-3.5 ${a.bg}`} />{a.name} · {a.pct}% · {a.amount}
          </button>
        ))}
      </div>
      <p
        id={out}
        aria-live="polite"
        className={`mt-5 grid grid-cols-1 items-baseline gap-x-5 gap-y-1 border-y border-line py-4 ${compact ? 'text-[.92rem] sm:grid-cols-[auto_minmax(0,1fr)]' : 'sm:grid-cols-[auto_auto_minmax(0,1fr)]'}`}
      >
        {cur ? (
          <>
            <b className="font-display text-[1.2rem]">{cur.name}</b>
            <span className="font-bold text-green-ink">{cur.pct}% · {cur.amount}</span>
            <span className={`text-muted ${compact ? 'sm:col-span-full' : ''}`}>{cur.text}</span>
          </>
        ) : (
          <span className="col-span-full text-muted">{HINT}</span>
        )}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ phases */

/** Woven strips mark what the initial plan funds; bare warp marks what comes later. */
export function Phases({ items, className = '' }) {
  const four = items.length === 4;
  return (
    <ol data-reveal="rv-w" className={`grid grid-cols-1 border-t-[1.5px] border-forest-ink ${four ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'} ${className}`}>
      {items.map((p, i) => (
        <li
          key={p.title}
          id={p.id}
          className={`flex scroll-mt-28 flex-col gap-2.5 pb-[26px] sm:pr-[22px] ${i > 0 ? 'border-line sm:border-l sm:pl-[22px]' : ''} ${four && i === 2 ? 'sm:max-lg:border-l-0 sm:max-lg:pl-0' : ''}`}
        >
          <span
            aria-hidden="true"
            data-strip
            className={`mb-3.5 h-[18px] sm:-mr-[22px] ${i > 0 ? 'sm:-ml-[22px]' : ''} ${four && i === 2 ? 'sm:max-lg:ml-0' : ''} ${p.woven ? 'bg-tibeb' : 'bg-warp'}`}
          />
          <h3>{p.title}</h3>
          <p className="text-[.98rem] text-muted">{p.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ statement */

export function Statement({ children, cite }) {
  return (
    <blockquote data-reveal="rv-w" className="tibeb-edges m-0 bg-forest px-[clamp(24px,6vw,80px)] py-[clamp(48px,6vw,76px)] text-on-forest">
      <p data-rise className="max-w-[34ch] font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-[1.3] font-medium tracking-[-.01em]">{children}</p>
      <cite className="mt-[18px] block text-[.92rem] font-semibold not-italic text-on-forest-2">{cite}</cite>
    </blockquote>
  );
}

/* ------------------------------------------------------------------ concept images with a lightbox */

export function ZoomImage({ src, alt, caption, className = '', width, height }) {
  const dialog = useRef(null);
  const canOpen = typeof HTMLDialogElement !== 'undefined';
  const label = caption && caption !== 'Illustrative concept' ? `${caption} (Illustrative concept)` : '(Illustrative concept)';
  const img = <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={`h-auto w-full object-cover ${className}`} />;
  if (!canOpen) return img;
  return (
    <>
      <button type="button" aria-label={`View larger: ${alt}`} onClick={() => dialog.current.showModal()} className="relative block w-full cursor-zoom-in">
        {img}
        <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-paper/90 text-forest-ink shadow-[0_2px_8px_rgba(20,32,25,.25)]">
          <Icon name="expand" className="size-5" />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
        className="lightbox fixed m-auto max-h-[92vh] max-w-[min(1200px,94vw)] overflow-visible border-0 bg-transparent p-0"
      >
        <button type="button" aria-label="Close" onClick={() => dialog.current.close()} className="absolute top-2.5 right-2.5 z-2 grid size-11 place-items-center rounded-full bg-paper text-ink shadow-[0_2px_8px_rgba(20,32,25,.35)]">
          <Icon name="close" className="size-6" />
        </button>
        <img src={src} alt={alt} className="mx-auto max-h-[82vh] w-auto max-w-full" />
        <p className="pt-3 text-center text-[.92rem] text-on-forest">{label}</p>
      </dialog>
    </>
  );
}

export function Label({ children }) {
  return <span className="inline-block rounded-xs border border-current px-2 py-0.5 text-[.8rem] font-bold text-ochre-ink">{children}</span>;
}
