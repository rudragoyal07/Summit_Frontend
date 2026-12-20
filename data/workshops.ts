// Workshops showcase data for the scrolling Home strip.
// TO UNLOCK A WORKSHOP: set `isUnlocked: true` and update its title, host, description & registerHref.
export type WorkshopTrack = "AI & Tech" | "Product & Design" | "Fundraising & Finance" | "Strategy & Growth";
export type WorkshopDay = 1 | 2 | 3;

export interface Workshop {
  id: string;
  slot: string;
  /** Flip to `true` when ready to reveal this workshop live on the homepage. */
  isUnlocked: boolean;
  title: string;
  track: WorkshopTrack;
  host: string;
  level: "Beginner Friendly" | "Hands-On Lab" | "Founder Track";
  description: string;
  day: WorkshopDay;
  duration: string;
  seatsTotal: number;
  seatsFilled: number;
  seats: string;
  takeaways: string[];
  prerequisites: string;
  image: string;
  registerHref: string;
}

const COVER = "/images/workshops/workshop-brain-cover.png";
const PASSES = "/passes";

function workshop(
  slot: string,
  w: Omit<Workshop, "slot" | "image" | "registerHref" | "seats">,
): Workshop {
  const remaining = Math.max(4, w.seatsTotal - w.seatsFilled);
  return {
    ...w,
    slot,
    seats: `${remaining} / ${w.seatsTotal} seats left`,
    image: COVER,
    registerHref: PASSES,
  };
}

export const WORKSHOPS: Workshop[] = [
  workshop("01", {
    id: "building-with-llm-agents",
    isUnlocked: false,
    title: "Building with LLM Agents",
    track: "AI & Tech",
    host: "FOUNDING ENGINEER · AI LAB",
    level: "Hands-On Lab",
    description: "Ship a working multi-tool AI agent end-to-end: structured prompting, tool calling, memory, and live deployment.",
    day: 1,
    duration: "3 hrs",
    seatsTotal: 80,
    seatsFilled: 66,
    takeaways: [
      "Architect tool-calling & retrieval pipelines from scratch",
      "Evaluate reliability, latency, and guardrails in production",
      "Leave with a live deployed agent repo built on campus",
    ],
    prerequisites: "Laptop required · Basic Python or TypeScript familiarity helpful.",
  }),
  workshop("02", {
    id: "consulting-workshop",
    isUnlocked: false,
    title: "Management Consulting Lab",
    track: "Strategy & Growth",
    host: "PARTNER · STRATEGY CONSULTING",
    level: "Beginner Friendly",
    description: "Crack real boardroom business cases the way top strategy consultants do, from MECE structuring to executive synthesis.",
    day: 1,
    duration: "2 hrs",
    seatsTotal: 100,
    seatsFilled: 74,
    takeaways: [
      "Break ambiguous business prompts into crisp issue trees",
      "Master rapid guesstimates and market-sizing sanity checks",
      "Present C-suite recommendations under time pressure",
    ],
    prerequisites: "Open to all students and aspiring consultants.",
  }),
  workshop("03", {
    id: "fundraising-101",
    isUnlocked: false,
    title: "Fundraising & Term Sheets 101",
    track: "Fundraising & Finance",
    host: "PARTNER · EARLY-STAGE VC",
    level: "Founder Track",
    description: "How founders raise their first institutional cheque: crafting the narrative, metrics investors verify, and term sheet traps.",
    day: 1,
    duration: "2 hrs",
    seatsTotal: 100,
    seatsFilled: 81,
    takeaways: [
      "Build a crisp 10-slide pre-seed / seed investor deck",
      "Understand valuation caps, SAFEs, dilution & liquidation preferences",
      "Run a disciplined investor funnel without losing product momentum",
    ],
    prerequisites: "Ideal for founders, startup teams, and aspiring VCs.",
  }),
  workshop("04", {
    id: "product-teardown",
    isUnlocked: false,
    title: "Product Teardown & Growth Loops",
    track: "Product & Design",
    host: "HEAD OF PRODUCT · UNICORN TECH",
    level: "Hands-On Lab",
    description: "Dissect iconic consumer & SaaS products, map their core retention loops, and redesign a high-impact user flow live.",
    day: 2,
    duration: "2 hrs",
    seatsTotal: 80,
    seatsFilled: 58,
    takeaways: [
      "Identify activation aha-moments and funnel drop-offs",
      "Design viral & retention loops rather than one-off campaigns",
      "Prioritize product bets with ruthless ROI frameworks",
    ],
    prerequisites: "Open to aspiring PMs, designers, and engineers.",
  }),
  workshop("05", {
    id: "no-code-mvp-sprint",
    isUnlocked: false,
    title: "Zero-to-MVP Rapid Build Sprint",
    track: "AI & Tech",
    host: "FOUNDER · PRODUCT STUDIO",
    level: "Hands-On Lab",
    description: "Go from raw startup idea to a clickable, payment-ready MVP in one focused afternoon using modern AI & low-code stacks.",
    day: 2,
    duration: "3 hrs",
    seatsTotal: 60,
    seatsFilled: 49,
    takeaways: [
      "Validate demand before writing thousands of lines of code",
      "Ship landing page, workflow automation & waitlist live",
      "Test your prototype with real users on the summit floor",
    ],
    prerequisites: "Bring your laptop and an idea you want to ship.",
  }),
  workshop("06", {
    id: "growth-marketing-lab",
    isUnlocked: false,
    title: "Growth & Distribution Playbook",
    track: "Strategy & Growth",
    host: "VP GROWTH · CONSUMER TECH",
    level: "Hands-On Lab",
    description: "Plan and critique real acquisition experiments: viral hooks, creator loops, paid CAC math, and honest attribution.",
    day: 2,
    duration: "2 hrs",
    seatsTotal: 90,
    seatsFilled: 64,
    takeaways: [
      "Design repeatable organic & paid acquisition channels",
      "Read cohort retention and unit-economics dashboards cleanly",
      "Avoid vanity metrics that burn early-stage runway",
    ],
    prerequisites: "Open to all tracks · Great for D2C and SaaS builders.",
  }),
  workshop("07", {
    id: "financial-modelling",
    isUnlocked: false,
    title: "Startup Financial Modelling",
    track: "Fundraising & Finance",
    host: "VICE PRESIDENT · INVESTMENT BANK",
    level: "Hands-On Lab",
    description: "Build a clean 3-statement startup financial model from scratch, stress-test burn scenarios, and defend unit economics.",
    day: 3,
    duration: "2 hrs",
    seatsTotal: 75,
    seatsFilled: 52,
    takeaways: [
      "Structure bottom-up revenue drivers & cohort assumptions",
      "Calculate runway, CAC payback, LTV, and gross margins",
      "Take home a clean reusable startup model template",
    ],
    prerequisites: "Laptop with Excel or Google Sheets recommended.",
  }),
  workshop("08", {
    id: "design-for-founders",
    isUnlocked: false,
    title: "Design Systems for Founders",
    track: "Product & Design",
    host: "DESIGN DIRECTOR · GLOBAL TECH",
    level: "Beginner Friendly",
    description: "The high-leverage UI/UX principles every founder needs: visual hierarchy, trust signals, and rapid user testing.",
    day: 3,
    duration: "2 hrs",
    seatsTotal: 70,
    seatsFilled: 47,
    takeaways: [
      "Audit landing pages for clarity, conversion & visual authority",
      "Build cohesive typography and spacing systems quickly",
      "Run 15-minute usability tests that uncover blind spots",
    ],
    prerequisites: "No formal design background required.",
  }),
  workshop("09", {
    id: "pitch-clinic",
    isUnlocked: false,
    title: "Live Investor Pitch Clinic",
    track: "Fundraising & Finance",
    host: "ANGEL INVESTOR & OPERATOR",
    level: "Founder Track",
    description: "Bring your startup pitch and get it dissected and rebuilt live on stage with blunt, actionable investor feedback.",
    day: 3,
    duration: "2 hrs",
    seatsTotal: 50,
    seatsFilled: 41,
    takeaways: [
      "Fix the top 5 red flags that make VCs pass in minute two",
      "Sharpen storytelling, opening hook, and ask clarity",
      "Practice handling tough objection questions calmly",
    ],
    prerequisites: "Founders with a deck get priority hot-seat slots.",
  }),
  workshop("10", {
    id: "legal-basics-for-startups",
    isUnlocked: false,
    title: "Founder Legal & Cap Table Clinic",
    track: "Fundraising & Finance",
    host: "PARTNER · STARTUP LAW FIRM",
    level: "Founder Track",
    description: "Incorporation, founder vesting, IP assignment, and ESOP pools: the early legal foundations that save startups later.",
    day: 1,
    duration: "2 hrs",
    seatsTotal: 60,
    seatsFilled: 38,
    takeaways: [
      "Set up founder equity splits with sensible cliff & vesting",
      "Protect core code, trademarks, and contractor IP cleanly",
      "Design an ESOP pool that actually attracts A-players",
    ],
    prerequisites: "Open to early founders and student entrepreneurs.",
  }),
  workshop("11", {
    id: "customer-discovery",
    isUnlocked: false,
    title: "Customer Discovery & B2B Sales",
    track: "Strategy & Growth",
    host: "FOUNDER · ENTERPRISE SAAS",
    level: "Hands-On Lab",
    description: "Run discovery calls that uncover painful budgets instead of polite compliments, and close your first 10 paying logos.",
    day: 2,
    duration: "2 hrs",
    seatsTotal: 60,
    seatsFilled: 42,
    takeaways: [
      "Ask non-leading discovery questions (The Mom Test in action)",
      "Craft cold outreach that gets replies from decision-makers",
      "Price B2B pilots and convert them into annual contracts",
    ],
    prerequisites: "Open to all builders and aspiring founders.",
  }),
  workshop("12", {
    id: "hardware-prototyping",
    isUnlocked: false,
    title: "DeepTech & Hardware Prototyping",
    track: "AI & Tech",
    host: "FOUNDER · ROBOTICS & DEEPTECH",
    level: "Hands-On Lab",
    description: "From CAD concept to working sensor-driven hardware prototype, bridging campus labs and scalable manufacturing.",
    day: 3,
    duration: "3 hrs",
    seatsTotal: 50,
    seatsFilled: 36,
    takeaways: [
      "Navigate rapid PCB, 3D printing, and BOM cost engineering",
      "Avoid common DFM pitfalls moving from 1 unit to 1,000",
      "Explore non-dilutive hardware grants & incubation paths",
    ],
    prerequisites: "Great for engineering students and hardware founders.",
  }),
];
