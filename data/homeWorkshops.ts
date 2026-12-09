// Home "Workshops" carousel cards (Figma 410:2331–410:2333). The 4th card is EXTRA (not in Figma) for the carousel feel.

export interface WorkshopStat {
  value: string;
  label: string;
}

export interface HomeWorkshop {
  id: string;
  host: string;
  title: string;
  tagline: string;
  stats: WorkshopStat[];
  learn: string[];
  image: string;
}

const STATS: WorkshopStat[] = [
  { value: "3 hrs", label: "Duration" },
  { value: "120", label: "Seats" },
  { value: "Day 2", label: "Schedule" },
];

const IMAGE = "/images/home/workshop-brain.webp";

export const HOME_WORKSHOPS: HomeWorkshop[] = [
  {
    id: "building-with-llm-agents",
    host: "AI Lab",
    title: "Building with LLM Agents",
    tagline: "Ship a working AI agent end-to-end in one sitting.",
    stats: STATS,
    learn: ["Prompting, tools and memory", "Deploying your agent live"],
    image: IMAGE,
  },
  {
    id: "fundraising-101",
    host: "VC Firm",
    title: "Fundraising 101",
    tagline: "How founders actually raise their first cheque.",
    stats: STATS,
    learn: ["Writing a pitch investors read", "Valuation and term sheet basics"],
    image: IMAGE,
  },
  {
    id: "product-teardown",
    host: "Product Studio",
    title: "Product Teardown",
    tagline: "Take apart a famous product and rebuild its growth loop.",
    stats: STATS,
    learn: ["Finding the core loop", "Metrics that matter"],
    image: IMAGE,
  },
  {
    // EXTRA card (not in Figma).
    id: "go-to-market-sprint",
    host: "Growth Collective",
    title: "Go-To-Market Sprint",
    tagline: "Turn a product idea into a launch plan in an afternoon.",
    stats: STATS,
    learn: ["Picking your first customers", "Pricing and launch channels"],
    image: IMAGE,
  },
];

/** Index of the card shown centred on load (Figma shows the 2nd card active). */
export const HOME_WORKSHOPS_INITIAL_INDEX = 1;
