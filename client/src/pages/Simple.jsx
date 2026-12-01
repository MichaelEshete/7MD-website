import { Button } from '../components/ui.jsx';
import { PageHead } from '../components/plan.jsx';

export function Thanks() {
  return (
    <PageHead title="Thank you, your enquiry has been sent" lead="It has reached 7MD Corporation and we will reply by email. In the meantime you can keep reading the plan.">
      <div className="flex flex-wrap items-center gap-3">
        <Button to="/capital" arrow>See the capital plan</Button>
        <Button to="/roadmap" variant="line">The four phases</Button>
      </div>
    </PageHead>
  );
}

export function NotFound() {
  return (
    <PageHead title="This page could not be found" lead="The link may be out of date. Every part of the 7MD plan is reachable from the overview.">
      <div className="flex flex-wrap items-center gap-3">
        <Button to="/" arrow>Go to the overview</Button>
        <Button to="/sectors" variant="line">The seven sectors</Button>
      </div>
    </PageHead>
  );
}
