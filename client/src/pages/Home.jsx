import { Link } from 'react-router';
import Icon from '../components/Icon.jsx';
import { Button, DISCLAIMER, Ledger, Section, SectionHead, Status, VisionMission } from '../components/ui.jsx';
import { Allocation, Art, Loom, Threads } from '../components/plan.jsx';

const PRIORITIES = [
  { to: '/agribusiness', art: 'farm', name: 'Agribusiness', pct: '40%', amount: '$400,000', text: 'Crop farming, agricultural development and food production, with initial investment priority in Ethiopia.' },
  { to: '/real-estate', art: 'homes', name: 'Real estate', pct: '35%', amount: '$350,000', text: 'Residential property development and investment, beginning with carefully evaluated projects.' },
];

const EXPLORE = [
  { to: '/community', art: 'cafe', title: 'Community programs', text: 'Employee-owned coffee shops, 24-hour daycare, recognition programs and more.' },
  { to: '/health', img: '/assets/aerial.jpg', title: 'Health', text: 'Healthcare services and the long-term Ethiopia Medical Smart City vision.' },
  { to: '/education', art: 'book', title: 'Education', text: 'Learning centers, tutoring and educational resources, online and in person.' },
  { to: '/roadmap', art: 'hero', title: 'Roadmap', text: 'Four phases, from governance to all seven sectors.' },
];

export default function Home() {
  return (
    <>
      <section className="pt-[clamp(40px,6vw,84px)] pb-[clamp(56px,7vw,96px)]">
        <div className="wrap grid grid-cols-1 items-center gap-[clamp(32px,6vw,88px)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-[26px]">
            <h1 className="text-h1 md:max-w-[13ch]">Seven sectors, woven one phase at a time</h1>
            <p className="text-lead max-w-[56ch] text-muted">
              7MD Corporation is a proposed international holding company for the United States and Ethiopia. It starts with agribusiness and real estate, and adds five more sectors as governance and revenue mature.
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-3">
              <Button to="/capital" arrow>See the capital plan</Button>
              <Button to="/roadmap" variant="line">The four phases</Button>
            </div>
            <Status>{DISCLAIMER}</Status>
          </div>
          <Loom />
        </div>
      </section>

      <Section tight aria-label="Key facts">
        <Ledger items={[['Initial capital', '$1,000,000'], ['Capital source', 'Founder investment'], ['Proposed share capital', '10,000 shares at $100'], ['Business scope', 'United States and Ethiopia']]} />
      </Section>

      <Section tight>
        <SectionHead title="Two priorities on the loom first">
          Three quarters of the starting capital goes to two sectors. The other five are developed gradually as the company grows.
        </SectionHead>
        <div className="gap-wide grid grid-cols-1 md:grid-cols-2">
          {PRIORITIES.map((p) => (
            <Link key={p.to} to={p.to} data-reveal="rv" className="group flex flex-col gap-3.5 no-underline">
              <div className="tibeb-hem relative aspect-video overflow-hidden bg-cotton-2 [--edge:14px]">
                <Art name={p.art} className="transition-transform duration-600 ease-loom [@media(hover:hover)]:group-hover:scale-[1.03]" />
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <h3 className="text-[1.6rem]">{p.name}</h3>
                <span className="font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-none font-extrabold tracking-[-.03em] text-green-ink">
                  {p.pct}<small className="ml-1.5 text-base font-semibold tracking-normal text-muted">{p.amount}</small>
                </span>
              </div>
              <p className="max-w-[52ch] text-muted">{p.text}</p>
              <span className="inline-flex items-center gap-2 font-bold text-forest-ink">
                Open {p.name} <Icon name="arrow" className="size-[18px] transition-transform duration-[250ms] ease-loom group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="border-y border-line bg-paper">
        <SectionHead title="The seven in 7MD">
          Each sector is a thread on the loom. Two are woven first; the rest stay on the warp until the company is ready for them.
        </SectionHead>
        <Threads />
      </Section>

      <Section>
        <SectionHead title="Where the first $1,000,000 goes">
          Founder investment, managed through approved budgets, financial controls and management oversight.
        </SectionHead>
        <Allocation id="alloc1" />
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button to="/capital" variant="line" arrow>Capital and share structure</Button>
        </div>
      </Section>

      <Section tight>
        <SectionHead title="The plan behind the company" />
        <ul data-reveal="rv" className="border-t-[1.5px] border-forest-ink">
          {EXPLORE.map((e) => (
            <li key={e.to}>
              <Link
                to={e.to}
                className="group grid grid-cols-[56px_minmax(0,1fr)_24px] items-center gap-x-6 gap-y-1 border-b border-line py-[26px] no-underline transition-[background-color,padding] duration-300 ease-loom md:grid-cols-[72px_minmax(0,1fr)_minmax(0,1.2fr)_32px] [@media(hover:hover)]:hover:bg-paper [@media(hover:hover)]:hover:pl-3"
              >
                <span className="row-span-2 h-10 w-14 self-start overflow-hidden bg-cotton-2 md:row-span-1 md:h-12 md:w-[72px] md:self-auto">
                  {e.art ? <Art name={e.art} /> : <img src={e.img} alt="" loading="lazy" className="size-full object-cover" />}
                </span>
                <h3 className="text-[1.4rem]">{e.title}</h3>
                <p className="col-start-2 text-muted md:col-start-auto">{e.text}</p>
                <Icon name="arrow" className="col-start-3 row-span-2 row-start-1 text-forest-ink transition-transform duration-[250ms] ease-loom group-hover:translate-x-1 md:col-start-auto md:row-span-1 md:row-start-auto" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tight><VisionMission /></Section>
    </>
  );
}
