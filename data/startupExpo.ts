// Content for Startup Expo, Internship & Talent Fair, and Networking Lounge (29–31 Jan 2027).

export interface ExpoStat {
  value: number;
  suffix: string;
  label: string;
}

export interface ExpoZone {
  code: string;
  name: string;
  description: string;
  stalls: string;
  highlight: string;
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

export interface Investor {
  name: string;
  role: string;
  thesis: string;
  tags: string[];
  stage: "Pre-Seed" | "Seed" | "Series A";
  image?: string;
}

export interface FeaturedStartup {
  name: string;
  sector: "AI & DeepTech" | "SaaS & Cloud" | "FinTech" | "Consumer & D2C" | "Climate & EV";
  stage: string;
  oneLiner: string;
  hiring?: boolean;
  logo?: string;
}

export interface InvestorStat {
  value: string;
  label: string;
}

export const expoStats: ExpoStat[] = [
  { value: 120, suffix: "+", label: "Startups Exhibiting" },
  { value: 50, suffix: "+", label: "Investors & Micro-VCs" },
  { value: 300, suffix: "+", label: "Founders on Campus" },
  { value: 15000, suffix: "+", label: "Summit Footfall" },
];

export const expoZones: ExpoZone[] = [
  {
    code: "ZONE 01",
    name: "AI, Agents & DeepTech",
    description: "Foundation-model apps, developer tools, robotics, and frontier engineering labs live-demoing hardware and software.",
    stalls: "30+ Stalls",
    highlight: "Live Hardware & AI Demos",
  },
  {
    code: "ZONE 02",
    name: "SaaS, Cloud & Enterprise",
    description: "B2B software ventures scaling globally from India—product demos, enterprise workflows, and tech hiring.",
    stalls: "25+ Stalls",
    highlight: "B2B Product Floor",
  },
  {
    code: "ZONE 03",
    name: "FinTech & Digital Infra",
    description: "Next-gen payments, credit infra, wealth-tech, and compliance automation built for Bharat and global markets.",
    stalls: "20+ Stalls",
    highlight: "Fintech Sandbox",
  },
  {
    code: "ZONE 04",
    name: "Consumer, D2C & Climate",
    description: "Breakout consumer brands, EV mobility, clean-energy hardware, and interactive product sampling zones.",
    stalls: "45+ Stalls",
    highlight: "Experiential Showcase",
  },
];

export const internshipFairStats = [
  { value: "60+", label: "Hiring Startups" },
  { value: "250+", label: "Internship & FT Roles" },
  { value: "On-Spot", label: "Founder Interviews" },
];

export const internshipTracks = [
  { role: "Software & AI Engineering", demand: "Full-Stack · ML · Agents · Infra" },
  { role: "Product & UI/UX Design", demand: "APM · Product Design · Growth" },
  { role: "Founder's Office & Strategy", demand: "Chief of Staff · Ops · BizDev" },
  { role: "Marketing, Content & Brand", demand: "Growth · D2C · Community" },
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
      "An off-the-record evening for builders to swap honest war stories, hiring referrals, and GTM breakthroughs—no stage, no slides, just real conversations.",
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
      "Meet founders actively hiring interns and full-time builders across engineering, product, design, and Founder's Office roles—with on-spot interviews.",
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

export const investorStats: InvestorStat[] = [
  { value: "50+", label: "Active VCs & Angels" },
  { value: "₹500 Cr+", label: "Deployable Capital" },
  { value: "Pre-Seed → A", label: "Cheque Stages" },
];

export const investors: Investor[] = [
  { name: "Partner · Early-Stage VC", role: "Institutional Seed Fund", thesis: "Backing technical founders in B2B SaaS & FinTech infra", tags: ["FINTECH", "SAAS", "SEED"], stage: "Seed" },
  { name: "Principal · Consumer Fund", role: "Consumer & D2C Venture", thesis: "High-retention brands & Bharat consumer internet", tags: ["CONSUMER", "D2C", "PRE-SEED"], stage: "Pre-Seed" },
  { name: "Founder & Super-Angel", role: "AI & DevTools Syndicate", thesis: "First cheque into agentic AI & developer platforms", tags: ["AI", "DEVTOOLS", "PRE-SEED"], stage: "Pre-Seed" },
  { name: "Partner · Frontier Capital", role: "DeepTech & Climate VC", thesis: "Hardware, robotics, EV & industrial decarbonization", tags: ["CLIMATE", "DEEPTECH", "SERIES A"], stage: "Series A" },
  { name: "VP · HealthTech Ventures", role: "Bio & Health Fund", thesis: "Clinical AI, diagnostics & preventive health systems", tags: ["HEALTH", "BIOTECH", "SEED"], stage: "Seed" },
  { name: "IITR Alumni Angel Lead", role: "Campus Founders Syndicate", thesis: "Day-zero cheques for IIT Roorkee & student builders", tags: ["CAMPUS", "SAAS", "PRE-SEED"], stage: "Pre-Seed" },
  { name: "Partner · Scale Ventures", role: "B2B & Marketplace VC", thesis: "Supply-chain digitization & vertical marketplaces", tags: ["B2B", "MARKETPLACE", "SERIES A"], stage: "Series A" },
  { name: "Principal · Mobility Fund", role: "EV & Energy Venture", thesis: "Battery tech, autonomous systems & smart mobility", tags: ["MOBILITY", "EV", "SEED"], stage: "Seed" },
];

export const featuredStartups: FeaturedStartup[] = [
  { name: "NeuralForge AI", sector: "AI & DeepTech", stage: "Seed", oneLiner: "Autonomous code-verification & agent telemetry for enterprise engineering teams.", hiring: true },
  { name: "FinGrid Labs", sector: "FinTech", stage: "Pre-Seed", oneLiner: "Real-time treasury & automated reconciliation rails for B2B exporters.", hiring: true },
  { name: "VoltCraft Mobility", sector: "Climate & EV", stage: "Seed", oneLiner: "Modular swappable battery intelligence for urban light electric fleets.", hiring: false },
  { name: "StackPulse Cloud", sector: "SaaS & Cloud", stage: "Series A", oneLiner: "Zero-config observability and cost optimization for GPU inference clusters.", hiring: true },
  { name: "Kinetix Robotics", sector: "AI & DeepTech", stage: "Seed", oneLiner: "Vision-guided warehouse automation bots engineered out of Roorkee.", hiring: true },
  { name: "AuraBotanics", sector: "Consumer & D2C", stage: "Pre-Seed", oneLiner: "Clinical-grade functional nutrition tailored for high-output students & athletes.", hiring: false },
  { name: "LedgerFlow", sector: "FinTech", stage: "Seed", oneLiner: "Embedded credit underwriting APIs for MSME supply-chain distributors.", hiring: true },
  { name: "CarbonWeave", sector: "Climate & EV", stage: "Pre-Seed", oneLiner: "Industrial heat-recovery & carbon accounting telemetry for factories.", hiring: false },
  { name: "PromptDock", sector: "SaaS & Cloud", stage: "Pre-Seed", oneLiner: "Collaborative evaluation & prompt versioning workspace for AI product squads.", hiring: true },
  { name: "NivaCare AI", sector: "AI & DeepTech", stage: "Seed", oneLiner: "Multilingual clinical co-pilot streamlining diagnostics for Tier-2 hospitals.", hiring: true },
  { name: "TerraBrew", sector: "Consumer & D2C", stage: "Pre-Seed", oneLiner: "Single-origin Himalayan craft coffee & cold-brew hardware ecosystem.", hiring: false },
  { name: "ShipMatrix", sector: "SaaS & Cloud", stage: "Seed", oneLiner: "Predictive freight routing & live customs intelligence for D2C logistics.", hiring: true },
];
