// E-Summit'27 Competitions & Flagship Events catalog.
export type EventTrack = "Flagship" | "Startup & Pitch" | "Product & Tech" | "Strategy & Case" | "Finance & Markets";

export interface Event {
  slug: string;
  title: string;
  track: EventTrack;
  tagline: string;
  prizePool: string;
  teamSize: string;
  registered: string;
  status: "Registrations Open" | "Live Soon" | "Flagship";
  featured?: boolean;
  accentFrom: string;
  accentTo: string;
  image: string;
}

export const EVENT_TRACKS: ("All" | EventTrack)[] = [
  "All",
  "Flagship",
  "Startup & Pitch",
  "Product & Tech",
  "Strategy & Case",
  "Finance & Markets",
];

export const EVENTS: Event[] = [
  {
    slug: "ideastorm",
    title: "Ideastorm",
    track: "Flagship",
    tagline: "North India's premier B-Plan & startup pitch championship judged by top VCs and founders.",
    prizePool: "₹3,00,000+",
    teamSize: "2 – 5",
    registered: "1,480",
    status: "Flagship",
    featured: true,
    accentFrom: "#0f2978",
    accentTo: "#4a84ff",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "productathon",
    title: "Productathon",
    track: "Product & Tech",
    tagline: "36-hour flagship build-and-ship hackathon crafting AI, SaaS, and deeptech prototypes from scratch.",
    prizePool: "₹2,50,000+",
    teamSize: "2 – 4",
    registered: "1,320",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#122659",
    accentTo: "#36b6ff",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "startup-pitch-arena",
    title: "Startup Pitch Arena",
    track: "Startup & Pitch",
    tagline: "High-stakes live pitch floor where early-stage startups pitch directly to active angel syndicates.",
    prizePool: "₹2,00,000 + Funding",
    teamSize: "1 – 4",
    registered: "1,240",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#221a52",
    accentTo: "#6f7dff",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "case-quest",
    title: "Case Quest",
    track: "Strategy & Case",
    tagline: "Crack boardroom-grade corporate strategy and growth dilemmas sourced from partner consulting firms.",
    prizePool: "₹1,20,000",
    teamSize: "2 – 4",
    registered: "1,050",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#0b2d4d",
    accentTo: "#2d9cdb",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "market-sphere",
    title: "Market Sphere",
    track: "Finance & Markets",
    tagline: "Simulated equity, macro-trading, and capital allocation warfare under live market shocks.",
    prizePool: "₹1,00,000",
    teamSize: "1 – 3",
    registered: "940",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#0b194d",
    accentTo: "#2d68ff",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "dataforge",
    title: "DataForge",
    track: "Product & Tech",
    tagline: "Applied AI & data science challenge turning messy real-world datasets into deployable intelligence.",
    prizePool: "₹1,50,000",
    teamSize: "1 – 4",
    registered: "890",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#0d1f66",
    accentTo: "#598cff",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "bid-and-build",
    title: "Bid & Build",
    track: "Finance & Markets",
    tagline: "High-adrenaline auction & venture valuation arena where smart capital beats deep pockets.",
    prizePool: "₹80,000",
    teamSize: "2 – 4",
    registered: "760",
    status: "Registrations Open",
    accentFrom: "#29183d",
    accentTo: "#9b7cff",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "product-teardown",
    title: "Product Teardown",
    track: "Product & Tech",
    tagline: "Dissect iconic digital products, uncover retention leaks, and pitch a sharp 10x product roadmap.",
    prizePool: "₹90,000",
    teamSize: "1 – 3",
    registered: "680",
    status: "Registrations Open",
    accentFrom: "#0a2a4a",
    accentTo: "#3f9cff",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "build-your-brand",
    title: "Build Your Brand",
    track: "Strategy & Case",
    tagline: "Design a category-defining GTM, positioning, and viral growth campaign from zero to launch.",
    prizePool: "₹75,000",
    teamSize: "2 – 4",
    registered: "610",
    status: "Live Soon",
    accentFrom: "#281b2a",
    accentTo: "#e5a37a",
    image: "/images/home/event-brain.png",
  },
  {
    slug: "b-plan-competition",
    title: "Campus Founders Cup",
    track: "Startup & Pitch",
    tagline: "Dedicated national launchpad for college student ventures building real revenue-ready products.",
    prizePool: "₹1,50,000 + Credits",
    teamSize: "2 – 5",
    registered: "820",
    status: "Registrations Open",
    accentFrom: "#10235c",
    accentTo: "#5e9dff",
    image: "/images/home/event-brain.png",
  },
];
