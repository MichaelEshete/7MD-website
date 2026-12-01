import { Section, SectionHead } from '../components/ui.jsx';
import { PageHead, PrevNext, Threads } from '../components/plan.jsx';

export default function Sectors() {
  return (
    <>
      <PageHead
        title="Seven sectors, two to start"
        lead="7MD plans to take part in seven business areas. Agribusiness and real estate come first; the remaining five are developed gradually as the company grows."
        art="hero"
      />
      <Section tight>
        <SectionHead title="Where 7MD plans to operate">
          Two sectors start first. Manufacturing, health, education, mining, and technology, innovation and finance follow in later phases.
        </SectionHead>
        <Threads />
        <PrevNext />
      </Section>
    </>
  );
}
