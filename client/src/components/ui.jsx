import { Link } from 'react-router';
import Icon from './Icon.jsx';

const BTN = {
  base: 'group/btn inline-flex items-center gap-2.5 rounded-sm border-[1.5px] px-[22px] py-3.5 font-sans text-base font-bold no-underline transition-[background-color,color,border-color] duration-200 disabled:cursor-not-allowed',
  primary: 'border-transparent bg-forest text-on-forest hover:bg-green dark:bg-green dark:hover:bg-[#4d7e60]',
  line: 'border-forest-ink bg-transparent text-forest-ink hover:bg-forest hover:text-on-forest dark:hover:bg-green',
  ochre: 'border-transparent bg-ochre text-ink hover:bg-ochre-hover',
  small: 'px-4 py-2.5 text-[.92rem]',
};

export function btnClass(variant = 'primary', small = false) {
  return `${BTN.base} ${BTN[variant]} ${small ? BTN.small : ''}`;
}

function Arrow() {
  return <Icon name="arrow" className="size-[18px] transition-transform duration-[250ms] ease-loom group-hover/btn:translate-x-[3px]" />;
}

/** Link styled as a button. Internal paths use the router; "#…" anchors stay plain links. */
export function Button({ to, variant = 'primary', small, arrow, children, className = '' }) {
  const cls = `${btnClass(variant, small)} ${className}`;
  const inner = <>{children}{arrow && <Arrow />}</>;
  if (to.startsWith('#') || to.startsWith('/api/')) return <a className={cls} href={to}>{inner}</a>;
  return <Link className={cls} to={to}>{inner}</Link>;
}
export { Arrow };

export function Section({ children, tight = false, className = '', ...rest }) {
  return (
    <section className={`${tight ? 'sec-b' : 'sec-y'} ${className}`} {...rest}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({ title, children }) {
  return (
    <div data-reveal="rv" className="mb-[clamp(32px,4vw,52px)] grid items-end gap-x-16 gap-y-6 md:grid-cols-2">
      <h2 className="text-h2">{title}</h2>
      {children && <p className="max-w-[60ch] text-muted">{children}</p>}
    </div>
  );
}

export function Status({ children, onDark = false }) {
  return (
    <p className={`flex max-w-[62ch] items-start gap-2.5 text-[.85rem] leading-normal ${onDark ? 'text-on-forest-2' : 'text-muted'}`}>
      <Icon name="info" className={`mt-0.5 size-[18px] ${onDark ? 'text-ochre' : 'text-ochre-ink'}`} />
      <span>{children}</span>
    </p>
  );
}

export function Note({ children, className = '' }) {
  return <p className={`max-w-[75ch] text-[.92rem] text-muted ${className}`}>{children}</p>;
}

/** Key figures in a ruled row. `items` = [[label, value], …] (three or four). */
const LEDGER_CELL = {
  3: ['', 'border-t sm:border-t-0 sm:border-l sm:pl-6', 'border-t sm:border-t-0 sm:border-l sm:pl-6'],
  4: ['', 'border-t sm:border-t-0 sm:border-l sm:pl-6', 'border-t md:border-t-0 md:border-l md:pl-6', 'border-t md:border-t-0 sm:border-l sm:pl-6'],
};
export function Ledger({ items }) {
  const cols = items.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 md:grid-cols-4';
  return (
    <dl data-reveal="rv" className={`grid grid-cols-1 border-t-[1.5px] border-b border-t-forest-ink border-b-line ${cols}`}>
      {items.map(([dt, dd], i) => (
        <div key={dt} className={`border-line pt-[22px] pb-6 pr-6 ${LEDGER_CELL[items.length][i]}`}>
          <dt className="text-[.85rem] font-semibold text-muted">{dt}</dt>
          <dd className="mt-1 font-display text-figure font-bold">{dd}</dd>
        </div>
      ))}
    </dl>
  );
}

const ICON_TINTS = ['text-green-ink', 'text-ochre-ink', 'text-madder-ink'];

/** Ruled list with icons (used instead of card grids). `items` = [[icon, title, text], …]. */
export function Ruled({ items }) {
  return (
    <ul data-reveal="rv-list" className="grid grid-cols-1 gap-x-[clamp(32px,5vw,72px)] border-t-[1.5px] border-forest-ink md:grid-cols-2">
      {items.map(([icon, title, text], i) => (
        <li key={title} className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-[18px] gap-y-1 border-b border-line py-[22px]">
          <Icon name={icon} className={`row-span-2 mt-0.5 size-7 ${ICON_TINTS[i % 3]}`} />
          <h3>{title}</h3>
          <p className="text-[.98rem] text-muted">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function VisionMission() {
  const items = [
    ['Our vision', 'To become a strong, respected and internationally recognized diversified corporation operating in the United States, Ethiopia and other markets.'],
    ['Our mission', 'To develop sustainable businesses, generate long-term shareholder value, create employment, promote innovation and contribute to economic and social development.'],
  ];
  return (
    <div data-reveal="rv" className="grid grid-cols-1 gap-loose md:grid-cols-2">
      {items.map(([h, p]) => (
        <div key={h} className="border-t-[1.5px] border-forest-ink pt-5">
          <h3 className="mb-3 text-[1.4rem]">{h}</h3>
          <p className="max-w-[48ch] text-muted">{p}</p>
        </div>
      ))}
    </div>
  );
}

export const DISCLAIMER = 'Preliminary business and investment plan, subject to legal registration, feasibility studies, regulatory approvals and final corporate authorization.';
