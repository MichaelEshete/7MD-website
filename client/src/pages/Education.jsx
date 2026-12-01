import { Ruled, Section, SectionHead } from '../components/ui.jsx';
import { PageHead, PrevNext } from '../components/plan.jsx';

export default function Education() {
  return (
    <>
      <PageHead
        title="Education"
        lead="Education is one of the five sectors 7MD will enter gradually. The vision is learning resources, tutoring and opportunities, online and in person."
        where="Sector 4 · Later phase"
        art="book"
      />
      <Section tight>
        <SectionHead title="Five ways to learn" />
        <Ruled items={[
          ['school', 'Online and physical learning centers', 'Places to learn on the web and in the community.'],
          ['video', 'Virtual tutoring and live classes', 'Real-time teaching from anywhere.'],
          ['book', 'Educational materials and resources', 'Study materials for students and teachers.'],
          ['people', 'Community learning and collaboration', 'People learning together and from each other.'],
          ['heart', 'Volunteering and educational partnerships', 'Volunteer opportunities and partnerships with schools and institutions.'],
        ]} />
        <PrevNext />
      </Section>
    </>
  );
}
