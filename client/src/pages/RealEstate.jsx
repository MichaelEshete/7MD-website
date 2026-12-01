import { Ledger, Ruled, Section, SectionHead } from '../components/ui.jsx';
import { PageHead, PrevNext } from '../components/plan.jsx';

export default function RealEstate() {
  return (
    <>
      <PageHead
        title="Real estate"
        lead="Residential property development and investment, beginning with carefully evaluated projects."
        where="Sector 6 · First priority"
        art="homes"
      />
      <Section tight>
        <Ledger items={[['Share of initial capital', '35%'], ['Amount', '$350,000'], ['Focus', 'Residential']]} />
      </Section>
      <Section tight>
        <SectionHead title="How 7MD approaches property" />
        <Ruled items={[
          ['store', 'Residential development', 'Building homes for families.'],
          ['coin', 'Property investment', 'Investing in residential property.'],
          ['shield', 'Careful evaluation', 'Each project is evaluated before the company commits.'],
        ]} />
        <PrevNext />
      </Section>
    </>
  );
}
