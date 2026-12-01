import { Link } from 'react-router';
import { Mark, Wordmark } from './Logo.jsx';
import { DISCLAIMER } from './ui.jsx';

const COLS = [
  ['The plan', [['/', 'Overview'], ['/sectors', 'Seven sectors'], ['/agribusiness', 'Agribusiness'], ['/real-estate', 'Real estate'], ['/health', 'Health']]],
  ['More', [['/education', 'Education'], ['/community', 'Community'], ['/capital', 'Capital'], ['/roadmap', 'Roadmap']]],
];

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-[.92rem] text-on-forest-2">
      <div data-reveal="rv-band" className="bg-tibeb-wide h-8" />
      <div className="wrap grid grid-cols-2 gap-x-12 gap-y-8 pt-14 pb-10 md:grid-cols-[minmax(0,1.3fr)_repeat(2,minmax(0,1fr))]">
        <div className="col-span-2 md:col-span-1">
          <span className="inline-flex items-center gap-3">
            <span className="inline-flex rounded-sm bg-paper px-[7px] py-1.5"><Mark className="h-10" /></span>
            <Wordmark onDark />
          </span>
          <p className="mt-2 max-w-[40ch]">A proposed diversified holding company for the United States and Ethiopia.</p>
        </div>
        {COLS.map(([head, links]) => (
          <div key={head}>
            <p className="mb-3 text-[.85rem] font-bold text-on-forest">{head}</p>
            <ul className="grid gap-1.5">
              {links.map(([to, label]) => (
                <li key={to}><Link to={to} className="no-underline hover:text-on-forest hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <p className="col-span-full border-t border-on-forest-2/20 pt-[22px] leading-[1.55]">
          {DISCLAIMER} It is not an offer to sell shares. Images on this site are illustrative concepts, not finished designs.
        </p>
      </div>
    </footer>
  );
}
