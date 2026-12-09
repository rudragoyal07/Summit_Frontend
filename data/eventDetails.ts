// Event details content (Figma 383:354), keyed by event slug; unknown slugs fall back to DEFAULT_EVENT.

export const ED_ICONS = "/icons/event-details";

export interface EventMeta {
  icon: string;
  label: string;
}

export interface EventKeyInfo {
  icon: string;
  label: string;
  value: string;
}

export interface EventPrize {
  label: string;
  value: string;
  caption: string;
}

export interface EventStage {
  /** e.g. "ROUND 1" */
  round: string;
  title: string;
  status: string;
  /** Highlighted (current) stage: blue glowing rail dot, brighter border + status pill. */
  active: boolean;
  description: string;
  date: string;
}

export interface EventStat {
  icon: string;
  label: string;
  value: string;
}

export interface EventDetails {
  slug: string;
  title: string;
  description: string;
  banner: { src: string; alt: string };
  meta: EventMeta[];
  keyInfo: EventKeyInfo[];
  eligibility: string[];
  prizes: EventPrize[];
  stages: EventStage[];
  detailsNote: string;
  detailsLinkLabel: string;
  /** External registration page (Figma: "handled on Unstop"). */
  unstopUrl: string;
  register: {
    daysLeft: string;
    heading: string;
    ctaLabel: string;
    moreInfoLabel: string;
    shareLabel: string;
    stats: EventStat[];
  };
}

// TODO(content): Figma names no event-specific Unstop URL — replace with each event's real listing.
const UNSTOP_URL = "https://unstop.com/";

/** Exact Figma copy (event "IDEASTORM"). */
export const DEFAULT_EVENT: EventDetails = {
  slug: "ideastorm",
  title: "IDEASTORM",
  description:
    "Turn a raw idea into a strategy. Pitch a problem worth solving, back it with a plan, and defend it in front of founders and investors.",
  banner: { src: "/images/event-details/event-banner-brain.png", alt: "Glowing holographic brain artwork" },
  meta: [
    { icon: `${ED_ICONS}/icon-map-pin.svg`, label: "Offline" },
    { icon: `${ED_ICONS}/icon-tag.svg`, label: "Competition" },
    { icon: `${ED_ICONS}/icon-calendar.svg`, label: "E-Summit'27 · IIT Roorkee" },
  ],
  keyInfo: [
    { icon: `${ED_ICONS}/icon-map-pin-lg.svg`, label: "LOCATION", value: "IIT Roorkee" },
    { icon: `${ED_ICONS}/icon-users-lg.svg`, label: "TEAM SIZE", value: "2 – 5 members" },
    { icon: `${ED_ICONS}/icon-calendar-lg.svg`, label: "MODE", value: "Offline" },
    { icon: `${ED_ICONS}/icon-tag-lg.svg`, label: "CATEGORY", value: "Strategy & Planning" },
  ],
  eligibility: [
    "Undergraduate",
    "Postgraduate",
    "Engineering Students",
    "Management",
    "Arts, Commerce, Sciences & Others",
    "Law",
    "Medical",
    "Experienced Professionals",
  ],
  prizes: [
    { label: "PRIZE POOL", value: "₹80,000", caption: "Across winning teams" },
    { label: "PRE-PLACEMENT", value: "PPIs", caption: "For top performers" },
    { label: "CERTIFICATES", value: "All finalists", caption: "Participation & merit" },
  ],
  stages: [
    {
      round: "ROUND 1",
      title: "Submission Round",
      status: "LIVE SOON",
      active: true,
      description: "Submit an abstract of your idea along with your team details on Unstop.",
      date: "17 Dec 26, 12:01 AM → 19 Dec 26, 11:59 PM",
    },
    {
      round: "ROUND 2",
      title: "Shortlist & Mentoring",
      status: "UPCOMING",
      active: false,
      description: "Shortlisted teams refine their strategy with mentor feedback.",
      date: "Dates to be announced",
    },
    {
      round: "FINALE",
      title: "Pitch at E-Summit'27",
      status: "UPCOMING",
      active: false,
      description: "Top teams pitch live to the jury at IIT Roorkee.",
      date: "29 – 31 Jan 2027",
    },
  ],
  detailsNote: "Rules, judging criteria and submission format are on Unstop.",
  detailsLinkLabel: "Read full details",
  unstopUrl: UNSTOP_URL,
  register: {
    daysLeft: "13 DAYS LEFT TO REGISTER",
    heading: "Think you've got it?",
    ctaLabel: "Register",
    moreInfoLabel: "More info on Unstop",
    shareLabel: "Share with your team",
    stats: [
      { icon: `${ED_ICONS}/icon-user.svg`, label: "Registered", value: "24" },
      { icon: `${ED_ICONS}/icon-calendar.svg`, label: "Deadline", value: "19 Dec 2026" },
      { icon: `${ED_ICONS}/icon-users.svg`, label: "Team size", value: "2 – 5" },
      { icon: `${ED_ICONS}/icon-tag.svg`, label: "Prizes", value: "₹80,000 + PPIs" },
    ],
  },
};

/** Same structure/copy as the Figma event; only the title and registered count follow the Home event cards. */
function variant(slug: string, title: string, registered: string): EventDetails {
  return {
    ...DEFAULT_EVENT,
    slug,
    title,
    register: {
      ...DEFAULT_EVENT.register,
      stats: DEFAULT_EVENT.register.stats.map((s) => (s.label === "Registered" ? { ...s, value: registered } : s)),
    },
  };
}

export const EVENTS: Record<string, EventDetails> = {
  "startup-pitch-arena": variant("startup-pitch-arena", "Startup Pitch Arena", "1,240"),
  ideathon: variant("ideathon", "Ideathon", "980"),
  "bid-and-build": variant("bid-and-build", "Bid & Build", "760"),
  "case-study-challenge": variant("case-study-challenge", "Case Study Challenge", "1,050"),
  "b-plan-competition": variant("b-plan-competition", "B-Plan Competition", "890"),
  "product-teardown": variant("product-teardown", "Product Teardown", "640"),
};

export function getEventDetails(slug: string): EventDetails {
  return EVENTS[slug] ?? DEFAULT_EVENT;
}
