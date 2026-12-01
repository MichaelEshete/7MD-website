import { Ruled, Section, SectionHead } from '../components/ui.jsx';
import { Art, PageHead, PrevNext } from '../components/plan.jsx';

export default function Community() {
  return (
    <>
      <PageHead
        title="Businesses and programs that bring people together"
        lead="Alongside its seven sectors, the vision includes community-centered ventures and programs that connect people, businesses and institutions."
        art="mesob"
      />
      <Section tight>
        <SectionHead title="Employee-owned coffee shops">Coffee with shared ownership.</SectionHead>
        <div data-reveal="rv" className="grid grid-cols-1 items-center gap-[clamp(28px,5vw,64px)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <figure className="aspect-[2/1] bg-cotton-2"><Art name="cafe" /></figure>
          <div className="flex flex-col gap-4">
            <p className="text-muted">A network of community-focused coffee shops where every team member and customer-member shares in the success they help create.</p>
            <p className="text-muted">Each shop serves specialty coffee and fresh food prepared daily, and is designed as a gathering place for the neighborhood.</p>
          </div>
        </div>
        <div className="mt-block">
          <Ruled items={[
            ['people', 'Owned by the team', 'Each shop is set up as a cooperative, so the people who work there build ownership and share in the profits.'],
            ['star', 'Customer-members', 'Customers can join as members and receive member benefits.'],
            ['coffee', 'Quality coffee and fresh food', 'Specialty coffee with pastries, sandwiches and meals made fresh each day.'],
            ['pin', 'Built to grow', 'One shop model that can open in community after community.'],
          ]} />
        </div>
      </Section>
      <Section tight>
        <SectionHead title="Supporting families and entrepreneurs" />
        <Ruled items={[
          ['clock', '24-hour daycare centers', 'Round-the-clock childcare that supports mothers.'],
          ['cart', 'Online marketplace', 'One place for people to buy and sell.'],
          ['store', 'Restaurants and shopping malls', 'Places to gather, eat and shop, with space for local businesses.'],
          ['people', 'Mentorship and entrepreneurial support', 'Guidance for people starting and growing a business.'],
        ]} />
      </Section>
      <Section tight>
        <SectionHead title="Celebrating and including everyone" />
        <Ruled items={[
          ['tv', 'Weekly TV show', 'Highlighting mothers, teachers, healthcare professionals and community success stories.'],
          ['trophy', 'Recognition programs', 'Monthly and annual awards honoring outstanding mothers, teachers, doctors and nurses.'],
          ['ball', 'Sports clubs', 'Promoting teamwork, fitness and community participation.'],
          ['access', 'Inclusion initiative', 'Promoting inclusion, respecting elders, honoring disabled military veterans and recognizing people facing different life challenges.'],
        ]} />
        <PrevNext />
      </Section>
    </>
  );
}
