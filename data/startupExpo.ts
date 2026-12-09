// Content for the Startup Expo page (Figma 396:825): hero stats, networking sessions, investors, featured startups.

export interface ExpoStat {
  /** Numeric part animated by the count-up (final value matches Figma). */
  value: number;
  /** Text after the number, e.g. "+". */
  suffix: string;
  label: string;
}

export interface NetworkingEvent {
  number: string;
  audience: string;
  title: string;
  description: string;
  day: string;
  time: string;
  venue: string;
  href: string;
}

export interface Investor {
  name: string;
  role: string;
  tags: string[];
  /** Optional headshot; falls back to the Figma gradient placeholder. */
  image?: string;
}

export interface FeaturedStartup {
  name: string;
  /** Optional logo; falls back to the name text tile. */
  logo?: string;
}

export interface InvestorStat {
  value: string;
  label: string;
}

export const expoStats: ExpoStat[] = [
  { value: 120, suffix: "+", label: "Startups exhibiting" },
  { value: 50, suffix: "+", label: "Investors & VCs" },
  { value: 300, suffix: "+", label: "Founders attending" },
  { value: 10000, suffix: "+", label: "Visitors over 3 days" },
];

export const networkingEvents: NetworkingEvent[] = [
  {
    number: "01",
    audience: "FOUNDERS × INVESTORS",
    title: "Investor Speed-Dating",
    description: "Ten-minute one-on-ones between shortlisted startups and investors. Pre-booked slots, no cold pitching.",
    day: "Day 1",
    time: "4:00 – 6:00 PM",
    venue: "Investor Lounge",
    href: "/signup",
  },
  {
    number: "02",
    audience: "FOUNDERS ONLY",
    title: "Founders' Mixer",
    description: "An evening for founders to swap war stories, hiring tips and intros, with no stage and no slides.",
    day: "Day 1",
    time: "7:00 – 9:00 PM",
    venue: "Convocation Lawns",
    href: "/signup",
  },
  {
    number: "03",
    audience: "ALL ATTENDEES",
    title: "Demo Day",
    description: "Expo startups get three minutes on stage to demo live in front of investors and the crowd.",
    day: "Day 2",
    time: "2:00 – 5:00 PM",
    venue: "Main Auditorium",
    href: "/signup",
  },
  {
    number: "04",
    audience: "STARTUPS × MENTORS",
    title: "Office Hours",
    description: "Book 20-minute slots with operators and mentors on product, growth, fundraising or hiring.",
    day: "Day 2",
    time: "10:00 AM – 1:00 PM",
    venue: "Mentor Bay",
    href: "/signup",
  },
  {
    number: "05",
    audience: "STUDENTS × STARTUPS",
    title: "Talent Connect",
    description: "Meet startups hiring interns and full-timers. Bring your CV; some teams interview on the spot.",
    day: "Day 3",
    time: "11:00 AM – 2:00 PM",
    venue: "Expo Hall",
    href: "/signup",
  },
  {
    number: "06",
    audience: "ALL ATTENDEES",
    title: "Closing Night Networking",
    description: "Wrap up E-Summit'27 with the speakers, investors and every founder from the floor.",
    day: "Day 3",
    time: "7:00 – 10:00 PM",
    venue: "Main Arena",
    href: "/signup",
  },
];

export const investorStats: InvestorStat[] = [
  { value: "50+", label: "Investors" },
  { value: "₹500 Cr+", label: "Combined AUM" },
  { value: "Pre-seed → A", label: "Stages" },
];

export const investors: Investor[] = [
  { name: "Investor Name", role: "Partner · Fund One", tags: ["FINTECH", "SAAS", "SEED"] },
  { name: "Investor Name", role: "Principal · Fund Two", tags: ["CONSUMER", "D2C", "PRE-SEED"] },
  { name: "Investor Name", role: "Angel Investor", tags: ["AI", "DEVTOOLS", "PRE-SEED"] },
  { name: "Investor Name", role: "Partner · Fund Three", tags: ["CLIMATE", "DEEPTECH", "SERIES A"] },
  { name: "Investor Name", role: "VP · Fund Four", tags: ["HEALTH", "BIOTECH", "SEED"] },
  { name: "Investor Name", role: "Founder & Angel", tags: ["EDTECH", "SAAS", "PRE-SEED"] },
  { name: "Investor Name", role: "Partner · Fund Five", tags: ["B2B", "MARKETPLACE", "SERIES A"] },
  { name: "Investor Name", role: "Associate · Fund Six", tags: ["MOBILITY", "EV", "SEED"] },
];

export const featuredStartups: FeaturedStartup[] = Array.from({ length: 12 }, (_, i) => ({
  name: `Startup ${String(i + 1).padStart(2, "0")}`,
}));
