// General Championship data for /general-championship — inter-college contingent championship at E-Summit'27.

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

export const GC_OVERVIEW = {
  eyebrow: "E-SUMMIT'27 · INTER-COLLEGE CONTINGENT ARENA",
  title: "General Championship",
  subtitle:
    "A summit-wide championship where college contingents compete head-to-head across diverse E-Summit'27 competitions. It recognises sustained excellence, consistency, and all-round performance—crowning the institution that demonstrates the strongest overall dominance across all three days at IIT Roorkee.",
};

export const GC_METRICS = [
  { value: "40+", label: "College Contingents" },
  { value: "10", label: "Scoring Arenas" },
  { value: "3 Days", label: "29–31 Jan 2027" },
  { value: "1 Trophy", label: "Overall Champion" },
];

export const GC_HOW_IT_WORKS: GcPillar[] = [
  {
    index: "01",
    title: "Form Your College Contingent",
    description:
      "Students from the same college or university register under one unified contingent identity with a designated Contingent Leader coordinating participation across events.",
  },
  {
    index: "02",
    title: "Compete Across Arenas",
    description:
      "Teams from your contingent enter flagship and track competitions—spanning startup pitching, product building, consulting case studies, data science, and finance.",
  },
  {
    index: "03",
    title: "Accumulate Standings Points",
    description:
      "Every finalist qualification and podium finish earns official points toward your college's leaderboard tally. Depth across multiple tracks beats a single lucky run.",
  },
  {
    index: "04",
    title: "Lift the General Championship",
    description:
      "At the Closing Ceremony in Convocation Hall, the highest-scoring institution is crowned E-Summit'27 General Champion alongside formal recognition and awards.",
  },
];

export const GC_POINTS_MATRIX: GcPointRow[] = [
  {
    tier: "Flagship Competitions (Ideastorm, Productathon, Startup Pitch Arena)",
    first: "100 pts",
    second: "70 pts",
    third: "45 pts",
    finalist: "20 pts",
  },
  {
    tier: "Track Competitions (Case Quest, DataForge, Market Sphere, Product Teardown)",
    first: "60 pts",
    second: "40 pts",
    third: "25 pts",
    finalist: "10 pts",
  },
  {
    tier: "Sprint & Strategy Arenas (Bid & Build, Build Your Brand, Campus Founders Cup)",
    first: "45 pts",
    second: "30 pts",
    third: "20 pts",
    finalist: "10 pts",
  },
];

export const GC_RULES: string[] = [
  "All members of a contingent must carry a valid college photo ID and hold an E-Summit'27 pass.",
  "A college may field multiple teams across competitions; the highest-placing team per event contributes full podium points, with bonus participation points for additional finalists.",
  "On-campus accommodation for visiting college contingents is provided by the E-Summit'27 team across 29–31 January 2027.",
  "Leaderboard standings are updated live on campus throughout the three days, with final verification by the E-Cell IIT Roorkee Core Committee.",
];
