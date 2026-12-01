import { useState } from 'react';
import { DISCLAIMER, Ledger, Note, Section, SectionHead } from '../components/ui.jsx';
import { Allocation, PageHead, PrevNext } from '../components/plan.jsx';
import { ALLOCATION } from '../content/plan.js';

export default function Capital() {
  // The cloth in the page head and the table below share one selection.
  const [sel, setSel] = useState(null);
  return (
    <>
      <PageHead
        title="Capital and shares"
        lead="The proposed starting capital of $1,000,000 comes from founder investment. Three quarters of it goes to the two priority sectors."
        aside={<Allocation id="alloc2" compact intro selected={sel} onSelect={setSel} />}
      />
      <Section tight>
        <Ledger items={[['Initial capital', '$1,000,000'], ['Capital source', 'Founder investment'], ['Founder ownership', '100%']]} />
      </Section>
      <Section tight>
        <SectionHead title="Allocation of the first $1,000,000" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <caption className="caption-bottom pt-3.5 text-left text-[.92rem] text-muted">
              All allocations will be managed through approved budgets, financial controls and appropriate management oversight.
            </caption>
            <thead>
              <tr className="[&>th]:border-b-[1.5px] [&>th]:border-forest-ink [&>th]:text-[.85rem] [&>th]:font-bold [&>th]:text-muted">
                <th scope="col">Investment area</th><th scope="col">Allocation</th><th scope="col">Amount (USD)</th>
              </tr>
            </thead>
            <tbody>
              {ALLOCATION.map((a, i) => (
                <tr key={a.key} className={`transition-colors duration-[250ms] ${sel === i ? 'bg-ochre/16' : ''}`}>
                  <td><i className={`mr-2.5 inline-block size-3 align-[-1px] ${a.bg}`} />{a.name}</td>
                  <td>{a.pct}%</td>
                  <td>{a.amount}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-display text-[1.2rem] font-bold [&>td]:border-t-[1.5px] [&>td]:border-b-0 [&>td]:border-forest-ink">
                <td>Total</td><td>100%</td><td>$1,000,000</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Section>
      <Section tight>
        <SectionHead title="Proposed initial capitalization" />
        <Ledger items={[['Authorized shares', '10,000'], ['Founder share price', '$100'], ['Initial founder shares', '10,000'], ['Founder investment', '$1,000,000']]} />
      </Section>
      <Section tight>
        <Note className="mt-5">{DISCLAIMER} It is not an offer to sell shares.</Note>
        <PrevNext />
      </Section>
    </>
  );
}
