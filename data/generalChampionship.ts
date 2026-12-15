// General Championship data for /general-championship — inter-college contingent championship at E-Summit'27.
import { ROUTES } from "@/lib/routes";

export interface GcPointRow {
  tier: string;
  first: string;
  second: string;
  third: string;
  finalist: string;
}

export interface GcPillar {
  index: string;
  title: string;
  description: string;
}

export interface GcCompetition {
  title: string;
  category: "Flagship Competition" | "Track Competition";
  href: string;
}

export const GC_OVERVIEW = {
  eyebrow: "E-SUMMIT'27 · WHERE CAMPUSES CLASH TO BUILD FUTURE CITADELS",
  title: "General Championship",
  subtitle:
    "The General Championship is E-Summit'27's ultimate inter-college arena, where entire campuses compete as one. College contingents go head-to-head across four high-stakes competitions, and every result adds to their college's overall score. Ideas, strategy, and execution all count: the championship rewards the institutions that perform consistently across the field, not just in a single event. When the scores are tallied, the three highest-scoring colleges are declared the General Championship winners — the campuses that best embody this year's theme, Reifying Future Citadels.",
};

export const GC_METRICS = [
  { value: "40+", label: "College Contingents" },
  { value: "4", label: "Scoring Competitions" },
  { value: "3 Days", label: "29–31 Jan 2027" },
  { value: "Top 3", label: "Championship Winners" },
];

export const GC_HOW_IT_WORKS: GcPillar[] = [
  {
    index: "01",
    title: "Form Your College Contingent",
    description:
      "Rally students from your college under a single contingent identity, led by a designated Contingent Leader who coordinates registrations and participation across competitions.",
  },
  {
    index: "02",
    title: "Compete Across Competitions",
    description:
      "Enter teams in the Flagship Competition, IdeaStorm, and the three Track Competitions — Case Quest, MarketSphere, and Mind the Product — testing innovation, strategy, and product thinking.",
  },
  {
    index: "03",
    title: "Accumulate Standings Points",
    description:
      "Every podium finish and finalist berth earns points for your college's overall tally. Consistent performance across all four competitions is the surest path up the leaderboard.",
  },
  {
    index: "04",
    title: "Claim the General Championship",
    description:
      "At the Closing Ceremony, the three highest-scoring colleges are declared the E-Summit'27 General Championship winners and receive formal recognition and awards.",
  },
];

export const GC_POINTS_NOTE =
  "Flagship and Track Competitions carry equal weightage. Points from every competition are tallied across the summit, and the three highest-scoring colleges are declared the General Championship winners.";

export const GC_POINTS_MATRIX: GcPointRow[] = [
  {
    tier: "Flagship Competition (IdeaStorm)",
    first: "100 pts",
    second: "70 pts",
    third: "45 pts",
    finalist: "20 pts",
  },
  {
    tier: "Track Competitions (Case Quest, MarketSphere, Mind the Product)",
    first: "100 pts",
    second: "70 pts",
    third: "45 pts",
    finalist: "20 pts",
  },
];

// The only four competitions that count toward the General Championship.
export const GC_COMPETITIONS: GcCompetition[] = [
  { title: "IdeaStorm", category: "Flagship Competition", href: ROUTES.event("ideastorm") },
  { title: "Case Quest", category: "Track Competition", href: ROUTES.event("case-quest") },
  // MarketSphere has no event page in the current events catalog — links to the competitions listing.
  { title: "MarketSphere", category: "Track Competition", href: ROUTES.events },
  { title: "Mind the Product", category: "Track Competition", href: ROUTES.event("mind-the-product") },
];

export const GC_RULES: string[] = [
  "Four Competitions: The General Championship comprises four competitions — one Flagship Competition (IdeaStorm) and three Track Competitions (Case Quest, MarketSphere, and Mind the Product).",
  "Maximum Teams per Competition: Each college may register a maximum of 2 teams in any single competition.",
  "Maximum Contingent Size: Across all four competitions, a college may field a maximum of 8 teams in the entire General Championship (4 competitions × 2 teams).",
  "Fixed Team Size: Every team must consist of exactly 4 members — no more, no fewer.",
  "Maximum Participants: A college may be represented by a maximum of 32 participants across all four competitions (8 teams × 4 members).",
];
