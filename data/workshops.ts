// Workshops page content: filter chips and workshop cards (Figma 385:447; first 9 are verbatim from Figma).
export type WorkshopDay = 1 | 2 | 3;

export interface Workshop {
  id: string;
  title: string;
  /** Geist Mono host line, e.g. "PARTNER · CONSULTING FIRM". */
  host: string;
  description: string;
  day: WorkshopDay;
  duration: string;
  seats: string;
  image: string;
  registerHref: string;
  detailsHref: string;
}

export interface WorkshopDayFilter {
  label: string;
  /** null = show every day. */
  day: WorkshopDay | null;
}

export const WORKSHOP_DAY_FILTERS: WorkshopDayFilter[] = [
  { label: "All", day: null },
  { label: "Day 1 · 29 Jan", day: 1 },
  { label: "Day 2 · 30 Jan", day: 2 },
  { label: "Day 3 · 31 Jan", day: 3 },
];

/** Cards revealed initially and per "Load more" click. */
export const WORKSHOPS_PAGE_SIZE = 9;

const COVER = "/images/workshops/workshop-brain-cover.png";
const SIGNUP = "/signup";

function workshop(w: Omit<Workshop, "image" | "registerHref" | "detailsHref">): Workshop {
  return { ...w, image: COVER, registerHref: SIGNUP, detailsHref: SIGNUP };
}

export const WORKSHOPS: Workshop[] = [
  workshop({
    id: "consulting-workshop",
    title: "Consulting Workshop",
    host: "PARTNER · CONSULTING FIRM",
    description: "Crack a real business case the way consultants do, from structuring the problem to presenting the ",
    day: 1,
    duration: "2 hrs",
    seats: "80 seats",
  }),
  workshop({
    id: "building-with-llm-agents",
    title: "Building with LLM Agents",
    host: "FOUNDER · AI STARTUP",
    description: "Ship a working AI agent end-to-end: prompting, tools, memory and putting it live in front of users.",
    day: 1,
    duration: "3 hrs",
    seats: "60 seats",
  }),
  workshop({
    id: "fundraising-101",
    title: "Fundraising 101",
    host: "PARTNER · VC FIRM",
    description: "How founders raise their first cheque: the pitch, the numbers investors read, and term sheet basics.",
    day: 1,
    duration: "2 hrs",
    seats: "100 seats",
  }),
  workshop({
    id: "product-teardown",
    title: "Product Teardown",
    host: "HEAD OF PRODUCT · COMPANY",
    description: "Take apart a famous product, find its core growth loop, and redesign one flow with your team.",
    day: 2,
    duration: "2 hrs",
    seats: "60 seats",
  }),
  workshop({
    id: "no-code-mvp-sprint",
    title: "No-Code MVP Sprint",
    host: "FOUNDER · STUDIO",
    description: "Go from idea to a clickable, testable MVP in one sitting using no-code tools.",
    day: 2,
    duration: "3 hrs",
    seats: "50 seats",
  }),
  workshop({
    id: "growth-marketing-lab",
    title: "Growth Marketing Lab",
    host: "GROWTH LEAD · STARTUP",
    description: "Plan and run a small growth experiment: channels, hooks, and how to read the results honestly.",
    day: 2,
    duration: "2 hrs",
    seats: "80 seats",
  }),
  workshop({
    id: "financial-modelling",
    title: "Financial Modelling",
    host: "ANALYST · INVESTMENT BANK",
    description: "Build a simple startup financial model from scratch and stress-test your assumptions.",
    day: 3,
    duration: "2 hrs",
    seats: "60 seats",
  }),
  workshop({
    id: "design-for-founders",
    title: "Design for Founders",
    host: "DESIGN LEAD · COMPANY",
    description: "The design basics every founder needs: clarity, hierarchy, and testing with real users.",
    day: 3,
    duration: "2 hrs",
    seats: "60 seats",
  }),
  workshop({
    id: "pitch-clinic",
    title: "Pitch Clinic",
    host: "ANGEL INVESTOR",
    description: "Bring your pitch and get it torn down and rebuilt live with direct investor feedback.",
    day: 3,
    duration: "2 hrs",
    seats: "40 seats",
  }),
  // --- Extras (NOT in Figma): same-style placeholders so "Load more" has a second batch to reveal. ---
  workshop({
    id: "legal-basics-for-startups",
    title: "Legal Basics for Startups",
    host: "PARTNER · LAW FIRM",
    description: "Incorporation, founder agreements and IP: the paperwork that saves your startup later.",
    day: 1,
    duration: "2 hrs",
    seats: "60 seats",
  }),
  workshop({
    id: "customer-discovery",
    title: "Customer Discovery",
    host: "FOUNDER · SAAS STARTUP",
    description: "Run interviews that reveal real problems, not polite answers, and turn them into decisions.",
    day: 2,
    duration: "2 hrs",
    seats: "50 seats",
  }),
  workshop({
    id: "hardware-prototyping",
    title: "Hardware Prototyping",
    host: "FOUNDER · DEEPTECH STARTUP",
    description: "Sketch, wire and test a working hardware prototype with off-the-shelf parts.",
    day: 3,
    duration: "3 hrs",
    seats: "40 seats",
  }),
];
