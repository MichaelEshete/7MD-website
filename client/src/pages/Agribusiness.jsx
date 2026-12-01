import { Ledger, Ruled, Section, SectionHead } from '../components/ui.jsx';
import { PageHead, PrevNext } from '../components/plan.jsx';

export default function Agribusiness() {
  return (
    <>
      <PageHead
        title="Agribusiness and farm development"
        lead="The largest share of starting capital goes to agribusiness, with initial investment priority in Ethiopia."
        where="Sector 1 · First priority"
        art="farm"
      />
      <Section tight>
        <Ledger items={[['Share of initial capital', '40%'], ['Amount', '$400,000'], ['Initial priority', 'Ethiopia']]} />
      </Section>
      <Section tight>
        <SectionHead title="Four areas of work" />
        <Ruled items={[
          ['pin', 'Crop farming', 'Growing crops as the foundation of the business.'],
          ['refresh', 'Agricultural development', 'Developing farms and farmland.'],
          ['cart', 'Food production', 'Producing food from what is grown.'],
          ['store', 'Agricultural processing', 'Planned for the future as the farms mature.'],
        ]} />
        <PrevNext />
      </Section>
    </>
  );
}
