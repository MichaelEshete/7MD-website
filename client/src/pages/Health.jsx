import { Note, Ruled, Section, SectionHead } from '../components/ui.jsx';
import { Label, PageHead, Phases, PrevNext, ZoomImage } from '../components/plan.jsx';

const STAGES = [
  { woven: true, title: 'Stage 1: A starter hospital', text: 'Diagnostics, emergency care, surgery and inpatient beds, with room to expand.' },
  { title: 'Stage 2: Specialty care', text: 'More beds and specialties such as heart and cancer care, with a wider medical district around them.' },
  { title: 'Stage 3: A regional campus', text: 'A connected campus for care, teaching and research that serves Ethiopia and wider Africa.' },
];

export default function Health() {
  return (
    <>
      <PageHead
        title="Health"
        lead="Health is one of the five sectors 7MD will enter gradually. The vision is accessible healthcare, anchored by a medical city in Ethiopia."
        where="Sector 3 · Later phase"
        art="health"
      />
      <Section tight>
        <SectionHead title="Ethiopia Medical Smart City">The long-term vision for the health sector.</SectionHead>
        <div data-reveal="rv" className="grid grid-cols-1 items-center gap-[clamp(28px,5vw,64px)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <figure>
            <ZoomImage src="/assets/aerial.jpg" width="1080" height="1080" className="aspect-[4/3]" alt="Concept rendering of a medical campus surrounded by housing and green hills in Ethiopia" caption="Illustrative concept" />
            <figcaption className="pt-3 text-[.92rem] text-muted"><Label>Illustrative concept</Label></figcaption>
          </figure>
          <div className="flex flex-col gap-4">
            <h3 className="text-[1.6rem]">Built small. Designed big.</h3>
            <p className="text-muted">A phased journey from a starter hospital to a regional campus for care, training, research and city-scale development.</p>
            <p className="text-muted">The hospital opens first and builds trust. Housing, hospitality, education and supporting businesses then grow around the medical core.</p>
          </div>
        </div>
        <Phases items={STAGES} className="mt-[clamp(48px,6vw,80px)]" />
        <div className="mt-block grid grid-cols-1 gap-[clamp(20px,3vw,40px)] md:grid-cols-2">
          {[
            ['/assets/campus.jpg', 'Concept rendering of hospital buildings in stone and glass around a landscaped courtyard with people walking', 'Architecture that bridges Ethiopian identity and international standards.'],
            ['/assets/lobby.jpg', 'Concept rendering of a bright hospital lobby with tall windows looking out to hills', 'A calm, light-filled welcome for patients and families.'],
          ].map(([src, alt, cap]) => (
            <figure key={src} data-reveal="rv">
              <ZoomImage src={src} alt={alt} caption={cap} className="aspect-[16/10]" />
              <figcaption className="pt-3 text-[.92rem] text-muted">{cap}</figcaption>
            </figure>
          ))}
        </div>
        <Note className="mt-5">Images are illustrative concepts, not finished designs.</Note>
      </Section>
      <Section tight>
        <SectionHead title="Five healthcare services" />
        <Ruled items={[
          ['video', 'Virtual medical consultations', 'Talk with a healthcare professional remotely.'],
          ['mind', 'Mental health support connections', 'Connecting people with mental health support.'],
          ['megaphone', 'Health education and awareness', 'Programs that share reliable health knowledge.'],
          ['list', 'Healthcare directories', 'Listings of hospitals, clinics and healthcare professionals.'],
          ['link', 'Provider partnerships', 'Partnerships with healthcare providers.'],
        ]} />
        <PrevNext />
      </Section>
    </>
  );
}
