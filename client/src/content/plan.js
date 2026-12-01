import ENQUIRY from '../../../shared/enquiry.json';

// Every figure here comes from the 7MD preliminary plan. Change numbers only when the plan changes.

/** Page order, used by the drawer, footer and the previous/next links. */
export const PAGES = [
  { to: '/', label: 'Overview' },
  { to: '/sectors', label: 'Seven sectors' },
  { to: '/agribusiness', label: 'Agribusiness' },
  { to: '/real-estate', label: 'Real estate' },
  { to: '/health', label: 'Health' },
  { to: '/education', label: 'Education' },
  { to: '/community', label: 'Community' },
  { to: '/capital', label: 'Capital' },
  { to: '/roadmap', label: 'Roadmap' },
];

export const MAIN_NAV = [
  { to: '/', label: 'Overview' },
  { to: '/sectors', label: 'Sectors' },
  { to: '/capital', label: 'Capital' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/community', label: 'Community' },
];

/** Illustrations in public/assets/art, with their descriptions. */
export const ART = {
  farm: ['/assets/art/farm.svg', 'Farm fields in the Ethiopian highlands with rows of crops, a tukul house and grain in the foreground'],
  homes: ['/assets/art/homes.svg', 'A row of new family homes with trees and green hills behind'],
  hero: ['/assets/art/hero.svg', 'Ethiopian highlands at sunrise with round tukul houses and acacia trees'],
  health: ['/assets/art/health.svg', 'A heart with a medical cross and a heartbeat line'],
  book: ['/assets/art/book.svg', "An open book showing Ge'ez and Latin letters under a graduation cap"],
  mesob: ['/assets/art/mesob.svg', 'A woven mesob basket table, where people share a meal together'],
  cafe: ['/assets/art/cafe.svg', 'An employee-owned coffee shop with people gathered at tables outside'],
};

export const SECTORS = [
  { n: 1, name: 'Agribusiness and Farm Development', text: 'Crop farming, food production and future agricultural processing.', first: true, to: '/agribusiness' },
  { n: 2, name: 'Manufacturing', text: 'Planned for a later phase as the company grows.' },
  { n: 3, name: 'Health', text: 'Healthcare services and a long-term medical city vision.', to: '/health' },
  { n: 4, name: 'Education', text: 'Learning centers, tutoring and educational resources.', to: '/education' },
  { n: 5, name: 'Mining', text: 'Planned for a later phase as the company grows.' },
  { n: 6, name: 'Real Estate', text: 'Residential property development and investment.', first: true, to: '/real-estate' },
  { n: 7, name: 'Technology, Innovation and Finance', text: 'Planned for a later phase as the company grows.' },
];

/** Allocation of the first $1,000,000. `bg` is the cloth colour, `fg` the text on it. */
export const ALLOCATION = [
  { key: 'agri', name: 'Agribusiness', pct: 40, amount: '$400,000', bg: 'bg-green', fg: 'text-on-forest', text: 'Crop farming, agricultural development and food production, with initial investment priority in Ethiopia.' },
  { key: 're', name: 'Real Estate', pct: 35, amount: '$350,000', bg: 'bg-ochre', fg: 'text-ink', text: 'Residential property development and investment, beginning with carefully evaluated projects.' },
  { key: 'wc', name: 'Working Capital', pct: 20, amount: '$200,000', bg: 'bg-madder', fg: 'text-on-forest', text: 'Funds for day-to-day operations, managed through approved budgets and financial controls.' },
  { key: 'rd', name: 'Research & Development', pct: 5, amount: '$50,000', bg: 'bg-forest dark:ring-1 dark:ring-inset dark:ring-white/25', fg: 'text-on-forest', text: 'Set aside for research and development, under appropriate management oversight.' },
];

export const PHASES = [
  { id: 'phase-1', woven: true, title: 'Phase 1: Build the foundation', short: 'Phase 1: Build the foundation', text: 'Establish corporate governance, legal structures and financial systems.' },
  { id: 'phase-2', woven: true, title: 'Phase 2: Launch the first two sectors', short: 'Phase 2: Launch agribusiness and real estate', text: 'Start agribusiness and real estate projects.' },
  { id: 'phase-3', title: 'Phase 3: Expand', short: 'Phase 3: Expand and build revenue', text: 'Grow operations and establish sustainable revenue streams.' },
  { id: 'phase-4', title: 'Phase 4: Enter the remaining sectors', short: 'Phase 4: Enter the remaining five sectors', text: 'Gradually enter manufacturing, health, education, mining, and technology, innovation and finance.' },
];

export const INTERESTS = ENQUIRY.interests;
export const LIMITS = ENQUIRY.limits;
