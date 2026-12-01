import { DISCLAIMER, Note, Section, SectionHead, VisionMission } from '../components/ui.jsx';
import { PageHead, Phases, PrevNext, Statement } from '../components/plan.jsx';
import { PHASES } from '../content/plan.js';

export default function Roadmap() {
  return (
    <>
      <PageHead
        title="A phased path to seven sectors"
        lead="7MD will grow in four phases, building strong governance first and adding sectors as the company matures."
        art="hero"
      />
      <Section tight>
        <SectionHead title="From foundation to full scope">
          Woven bands mark the phases the initial plan funds. Bare warp marks what comes later.
        </SectionHead>
        <Phases items={PHASES} />
      </Section>
      <Section tight>
        <Statement cite="Our aim">
          7MD Corporation aims to build a sustainable international business group through strategic investment, responsible management, strong corporate governance and long-term development.
        </Statement>
      </Section>
      <Section tight>
        <VisionMission />
        <Note className="mt-8">{DISCLAIMER}</Note>
        <PrevNext />
      </Section>
    </>
  );
}
