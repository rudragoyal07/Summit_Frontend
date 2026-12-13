// Sponsors & Partners page content + sponsorship reach metrics.

export interface TitleSponsor {
  name: string;
  tierTag: string;
  description: string;
  logoSrc?: string;
  logoAlt?: string;
  descriptionWidth: number;
}

export interface TierSponsor {
  name: string;
  category?: string;
  logoSrc?: string;
}

export interface SponsorTier {
  id: string;
  label: string;
  subtitle: string;
  sponsors: TierSponsor[];
}

export const SPONSOR_IMPACT_STATS = [
  { value: 15000, suffix: "+", label: "On-Campus Footfall" },
  { value: 250, suffix: "+", label: "Colleges Represented" },
  { value: 50, suffix: "M+", label: "Digital Impressions" },
  { value: 120, suffix: "+", label: "Startups & Ecosystem Partners" },
];

export const TITLE_SPONSORS: TitleSponsor[] = [
  {
    name: "InMobi Advertising × Glance",
    tierTag: "TITLE PARTNER",
    description:
      "Powering next-generation AI-native mobile discovery and lock-screen experiences—partnering with E-Summit'27 to back India's boldest student builders.",
    logoSrc: "/images/sponsors/logo-inmobi-glance.svg",
    logoAlt: "InMobi Advertising and Glance",
    descriptionWidth: 474,
  },
  {
    name: "Co-Title Partner · Open Slot",
    tierTag: "CO-TITLE PARTNER",
    description:
      "Headline North India's flagship entrepreneurship summit at IIT Roorkee with flagship stage presence, competition co-branding, and direct founder & talent access.",
    descriptionWidth: 440,
  },
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: "powered-by",
    label: "[ POWERED BY PARTNERS ]",
    subtitle: "Core technology, cloud, and AI infrastructure partners enabling E-Summit'27.",
    sponsors: [
      { name: "Cloud Partner", category: "INFRASTRUCTURE" },
      { name: "AI Compute Partner", category: "GENERATIVE AI" },
      { name: "Fintech Partner", category: "PAYMENTS" },
      { name: "Developer Platform", category: "DEVTOOLS" },
      { name: "Mobility Partner", category: "TRAVEL & TRANSIT" },
      { name: "Enterprise Partner", category: "STRATEGY" },
    ],
  },
  {
    id: "associate",
    label: "[ ASSOCIATE & TRACK SPONSORS ]",
    subtitle: "Leading companies backing flagship competitions, workshops, and the Startup Expo.",
    sponsors: [
      { name: "Ideastorm Partner", category: "VENTURE TRACK" },
      { name: "Productathon Partner", category: "HACKATHON" },
      { name: "Case Quest Partner", category: "CONSULTING" },
      { name: "Market Sphere Partner", category: "FINANCE" },
      { name: "Expo Lounge Partner", category: "STARTUP EXPO" },
      { name: "Workshop Partner", category: "SKILL LABS" },
    ],
  },
  {
    id: "partners",
    label: "[ ECOSYSTEM, VC & MEDIA PARTNERS ]",
    subtitle: "Venture funds, incubators, startup communities, and national media amplifying E-Summit'27.",
    sponsors: [
      { name: "TIDES IIT Roorkee", category: "INCUBATOR" },
      { name: "IITR Heritage Fund", category: "ALUMNI" },
      { name: "Startup India Hub", category: "ECOSYSTEM" },
      { name: "Unstop", category: "COMPETITION PLATFORM" },
      { name: "Campus Founders Fund", category: "MICRO-VC" },
      { name: "Angel Network India", category: "SYNDICATE" },
      { name: "Tech Media Partner", category: "NATIONAL PRESS" },
      { name: "Founder Podcast", category: "CREATOR MEDIA" },
      { name: "Design Community", category: "UX & PRODUCT" },
      { name: "AI Builders Guild", category: "DEVELOPER" },
      { name: "Outreach Partner", category: "CAMPUS NETWORK" },
      { name: "Hospitality Partner", category: "STAY & CAMPUS" },
    ],
  },
];

export const BECOME_SPONSOR_HREF = "mailto:esummit@iitr.ac.in";
