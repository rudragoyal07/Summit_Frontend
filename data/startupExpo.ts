// Content for Startup Expo, Internship & Talent Fair, and Networking Lounge (29–31 Jan 2027).

export interface ExpoStat {
  value: number;
  suffix: string;
  label: string;
}

export interface NetworkingEvent {
  number: string;
  audience: string;
  category: "Founders & VCs" | "Mentorship" | "Talent & Community";
  title: string;
  description: string;
  format: string;
  venue: string;
  passAccess: string;
  href: string;
}

export const expoStats: ExpoStat[] = [
  { value: 120, suffix: "+", label: "Startups Exhibiting" },
  { value: 50, suffix: "+", label: "Investors & Micro-VCs" },
  { value: 300, suffix: "+", label: "Founders on Campus" },
  { value: 15000, suffix: "+", label: "Summit Footfall" },
];

export const internshipFairStats = [
  { value: 50, label: "Internship and job selections" },
  { value: 15, label: "Recruiting partners" },
];

export const networkingEvents: NetworkingEvent[] = [
  {
    number: "01",
    audience: "FOUNDERS × INVESTORS",
    category: "Founders & VCs",
    title: "Investor Speed-Dating",
    description:
      "Curated ten-minute 1-on-1 pitch tables matching shortlisted startups with thesis-aligned VCs and angel syndicates. Zero cold emails, maximum signal.",
    format: "Pre-Matched 1-on-1 Tables",
    venue: "Investor Lounge · IITR",
    passAccess: "Exhibitor & Premium",
    href: "/#experiences",
  },
  {
    number: "02",
    audience: "FOUNDERS ONLY",
    category: "Founders & VCs",
    title: "Founders' Mixer",
    description:
      "An off-the-record evening for builders to swap honest war stories, hiring referrals, and GTM breakthroughs. No stage, no slides, just real conversations.",
    format: "Invite-Curated Roundtable",
    venue: "Convocation Lawns",
    passAccess: "Professional & Premium",
    href: "/#experiences",
  },
  {
    number: "03",
    audience: "STARTUPS × MENTORS",
    category: "Mentorship",
    title: "Operator Office Hours",
    description:
      "Book focused 20-minute deep-dive slots with Unicorn PMs, growth leaders, and startup lawyers to unblock product, fundraising, or hiring bottlenecks.",
    format: "1-on-1 Clinic Slots",
    venue: "Citadel Mentor Bay",
    passAccess: "Professional & Premium",
    href: "/#experiences",
  },
  {
    number: "04",
    audience: "CXOs × ECOSYSTEM LEADERS",
    category: "Founders & VCs",
    title: "CXO & VC Roundtables",
    description:
      "Closed-door thematic roundtables on Indian DeepTech, AI distribution, and Seed-to-Series A survival with visiting partners and executives.",
    format: "Closed-Door Forum",
    venue: "Senate Hall Lounge",
    passAccess: "Premium & Invitees",
    href: "/#experiences",
  },
  {
    number: "05",
    audience: "STUDENTS × STARTUPS",
    category: "Talent & Community",
    title: "Internship & Talent Connect",
    description:
      "Meet founders actively hiring interns and full-time builders across engineering, product, design, and Founder's Office roles, with on-spot interviews.",
    format: "Direct Hiring Floor",
    venue: "Startup Expo Arena",
    passAccess: "All Summit Passes",
    href: "/startup-expo#internship-fair",
  },
  {
    number: "06",
    audience: "ALL PASS HOLDERS",
    category: "Talent & Community",
    title: "IITR Alumni & Closing Night Gala",
    description:
      "Celebrate three days of E-Summit'27 with visiting IIT Roorkee founder alumni, keynote speakers, VCs, and builders from across India.",
    format: "Summit Finale Networking",
    venue: "Main Arena",
    passAccess: "Professional & Premium",
    href: "/#experiences",
  },
];

// Startup Expo brochure, pages 10 and 12. These are past participants, not a 2027 line-up.
export const previousInvestors = [
  {
    name: "Titan Capital",
    logo: "titan",
    focus: "Seed investing",
    href: "https://titancapital.vc/ourteam",
  },
  {
    name: "Eximius Ventures",
    logo: "eximius",
    focus: "Pre-seed venture capital",
    href: "https://eximiusvc.com/",
  },
  {
    name: "Inflection Point Ventures",
    logo: "inflection-point",
    focus: "Angel investing platform",
    href: "https://ipventures.in/",
  },
  {
    name: "IAN Group",
    logo: "ian",
    focus: "Indian Angel Network",
    href: "https://iangroup.vc/",
  },
  {
    name: "Imperier Holdings",
    logo: "imperier",
    focus: "Early-stage investing",
    href: "https://in.linkedin.com/company/imperier-holdings",
  },
  {
    name: "Invention Engine",
    logo: "invention-engine",
    focus: "AI and deep tech",
    href: "https://www.inventionengine.in/",
  },
  {
    name: "PedalStart",
    logo: "pedalstart",
    focus: "Startup accelerator",
    href: "https://www.pedalstart.com/startupsprint",
  },
  {
    name: "Punjab Angels Network",
    logo: "punjab-angels",
    focus: "Angel investor network",
    href: "https://punjabangelsnetwork.com/",
  },
  {
    name: "Convanto",
    logo: "convanto",
    focus: "Fundraising advisory",
    href: "https://www.convanto.com/about",
  },
  {
    name: "Finway",
    logo: "finway",
    focus: "Lending and financial services",
    href: "https://finway.in/company-overview.htm",
  },
  {
    name: "Marwari Catalysts",
    logo: "marwari-catalysts",
    focus: "Accelerator and venture studio",
    href: "https://www.marwaricatalysts.com/",
  },
  {
    name: "Indian Healthcare Angels",
    logo: "healthcare-angels",
    focus: "An initiative of BIORx Venture Advisors",
    href: "https://biorx.in/indian-healthcare-angels-iha/",
  },
];

export const featuredStartups = [
  { name: "Mindsy", logo: "mindsy" },
  { name: "parkoBot", logo: "parkobot" },
  { name: "Knovia.ai", logo: "knovia" },
  { name: "StockBox", logo: "stockbox" },
  { name: "Soil Concept", logo: "soil-concept" },
  { name: "Agri Joy", logo: "agri-joy" },
  { name: "NapTapGo", logo: "naptapgo" },
  { name: "DigiStay", logo: "digistay" },
  { name: "Xelift", logo: "xelift" },
  { name: "Mummy Ne Banaya", logo: "mummy-ne-banaya" },
  { name: "Visa Prep", logo: "visa-prep" },
  { name: "Tif Fit", logo: "tif-fit" },
  { name: "Vikasya", logo: "vikasya" },
  { name: "The Moronss", logo: "the-moronss" },
  { name: "HRC Fox", logo: "hrc-fox" },
];

export type Investor = (typeof previousInvestors)[number];
export type FeaturedStartup = (typeof featuredStartups)[number];

// Excerpts from the two E-Summit '26 founder accounts on page 8.
export const founderQuotes = [
  {
    name: "Sukriti Dhingra",
    role: "Founder & CEO, Mindsy",
    quote: "From pitching Mindsy in back-to-back meetings, to deep conversations with fellow founders, investors, and student innovators, the energy on campus was electric.",
  },
  {
    name: "Shishir Mohan",
    role: "Co-founder, Knovia.ai",
    quote: "Standing at IIT Roorkee, surrounded by brilliant founders, innovators, and students, it felt good to see this idea resonate with people who believe in solving real problems.",
  },
];
