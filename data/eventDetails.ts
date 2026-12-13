// Rich per-event details keyed by slug, aligned with E-Summit'27 (29–31 Jan 2027, IIT Roorkee).
import { EVENTS as EVENT_LIST } from "@/data/events";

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
  round: string;
  title: string;
  status: string;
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
  track: string;
  description: string;
  banner: { src: string; alt: string };
  meta: EventMeta[];
  keyInfo: EventKeyInfo[];
  eligibility: string[];
  prizes: EventPrize[];
  stages: EventStage[];
  judgingCriteria: string[];
  detailsNote: string;
  detailsLinkLabel: string;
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

const UNSTOP_URL = "https://unstop.com/";

function buildEvent(config: {
  slug: string;
  title: string;
  track: string;
  description: string;
  teamSize: string;
  prizePool: string;
  registered: string;
  mode?: string;
  category: string;
  round1Desc: string;
  round2Desc: string;
  finaleDesc: string;
  judgingCriteria: string[];
}): EventDetails {
  return {
    slug: config.slug,
    title: config.title,
    track: config.track,
    description: config.description,
    banner: { src: "/images/event-details/event-banner-brain.png", alt: `${config.title} — E-Summit'27 IIT Roorkee` },
    meta: [
      { icon: `${ED_ICONS}/icon-map-pin.svg`, label: config.mode ?? "Hybrid · Finale at IIT Roorkee" },
      { icon: `${ED_ICONS}/icon-tag.svg`, label: config.track },
      { icon: `${ED_ICONS}/icon-calendar.svg`, label: "29 – 31 Jan 2027 · IIT Roorkee" },
    ],
    keyInfo: [
      { icon: `${ED_ICONS}/icon-map-pin-lg.svg`, label: "FINALE VENUE", value: "IIT Roorkee" },
      { icon: `${ED_ICONS}/icon-users-lg.svg`, label: "TEAM SIZE", value: `${config.teamSize} members` },
      { icon: `${ED_ICONS}/icon-calendar-lg.svg`, label: "SUMMIT DATES", value: "29 – 31 Jan 2027" },
      { icon: `${ED_ICONS}/icon-tag-lg.svg`, label: "CATEGORY", value: config.category },
    ],
    eligibility: [
      "Undergraduate Students",
      "Postgraduate & MBA Students",
      "Engineering & Tech Builders",
      "Aspiring Founders & Early-Stage Startups",
      "Design, Management & Economics",
      "Experienced Professionals",
    ],
    prizes: [
      { label: "PRIZE POOL", value: config.prizePool, caption: "Cash, cloud credits & grants" },
      { label: "OPPORTUNITIES", value: "PPIs & Mentorship", caption: "Direct founder & VC connect" },
      { label: "RECOGNITION", value: "National Merit", caption: "IIT Roorkee E-Summit certification" },
    ],
    stages: [
      {
        round: "ROUND 1",
        title: "Online Qualifier & Submission",
        status: "REGISTRATIONS OPEN",
        active: true,
        description: config.round1Desc,
        date: "Online · Pre-Summit",
      },
      {
        round: "ROUND 2",
        title: "Shortlist & Mentor Refinement",
        status: "UPCOMING",
        active: false,
        description: config.round2Desc,
        date: "Online · January 2027",
      },
      {
        round: "FINALE",
        title: "Live Showdown at E-Summit'27",
        status: "ON CAMPUS",
        active: false,
        description: config.finaleDesc,
        date: "29 – 31 Jan 2027 · IIT Roorkee",
      },
    ],
    judgingCriteria: config.judgingCriteria,
    detailsNote: "Complete problem statement, rulebook, and submission guidelines are hosted on Unstop.",
    detailsLinkLabel: "View official rulebook",
    unstopUrl: UNSTOP_URL,
    register: {
      daysLeft: "REGISTRATIONS LIVE FOR E-SUMMIT'27",
      heading: "Ready to build & compete?",
      ctaLabel: "Register Now",
      moreInfoLabel: "View listing on Unstop",
      shareLabel: "Share with your team",
      stats: [
        { icon: `${ED_ICONS}/icon-user.svg`, label: "Registered", value: config.registered },
        { icon: `${ED_ICONS}/icon-calendar.svg`, label: "Finale", value: "29 – 31 Jan 2027" },
        { icon: `${ED_ICONS}/icon-users.svg`, label: "Team size", value: config.teamSize },
        { icon: `${ED_ICONS}/icon-tag.svg`, label: "Prizes", value: config.prizePool },
      ],
    },
  };
}

export const EVENTS: Record<string, EventDetails> = {
  ideastorm: buildEvent({
    slug: "ideastorm",
    title: "IDEASTORM",
    track: "Flagship",
    description:
      "Turn raw conviction into an investable citadel. Pitch a high-leverage problem, back it with sharp unit economics, and defend your venture in front of India's leading VCs and founders at IIT Roorkee.",
    teamSize: "2 – 5",
    prizePool: "₹3,00,000+",
    registered: "1,480",
    category: "Business Plan & Venture Pitch",
    round1Desc: "Submit your executive deck covering problem depth, solution architecture, traction/validation, and GTM.",
    round2Desc: "Shortlisted ventures receive 1-on-1 mentoring from operators and angel investors to sharpen financial models.",
    finaleDesc: "Top national finalists pitch live on stage at IIT Roorkee before a panel of Tier-1 VCs and unicorn founders.",
    judgingCriteria: ["Market Depth & Urgency", "Business Model & Unit Economics", "Execution Readiness & Moat", "Pitch Clarity & Q&A Defense"],
  }),
  productathon: buildEvent({
    slug: "productathon",
    title: "PRODUCTATHON",
    track: "Product & Tech",
    description:
      "IIT Roorkee's flagship 36-hour product engineering hackathon. Go from problem brief to deployed full-stack / AI prototype—judged on real user impact, engineering craft, and shipping velocity.",
    teamSize: "2 – 4",
    prizePool: "₹2,50,000+",
    registered: "1,320",
    category: "AI & Product Hackathon",
    round1Desc: "Select a partner problem track and submit your product architecture, user flow, and technical approach.",
    round2Desc: "Shortlisted squads build a working MVP prototype with guidance from staff engineers and product mentors.",
    finaleDesc: "Live 36-hour sprint & demo showcase on campus at E-Summit'27 with live jury Q&A.",
    judgingCriteria: ["Working Prototype & Code Quality", "UX Polish & Product Thinking", "Technical Innovation", "Scalability & Demo Impact"],
  }),
  "startup-pitch-arena": buildEvent({
    slug: "startup-pitch-arena",
    title: "STARTUP PITCH ARENA",
    track: "Startup & Pitch",
    description:
      "Built for early-stage founders with a working MVP or initial traction. Step onto the pitch floor, present your growth engine, and unlock direct investor conversations and non-dilutive grants.",
    teamSize: "1 – 4",
    prizePool: "₹2,00,000 + Funding",
    registered: "1,240",
    category: "Live Startup Pitching",
    round1Desc: "Submit your pitch deck, product demo link, and key traction metrics for initial investor screening.",
    round2Desc: "Selected founders join virtual diligence & pitch-polishing sessions with partner micro-VCs.",
    finaleDesc: "Live 7-minute pitch + rapid-fire investor Q&A in front of 50+ visiting VCs and angels at IIT Roorkee.",
    judgingCriteria: ["Founder-Market Fit", "Traction & Early Validation", "Scalable Distribution", "Capital Efficiency"],
  }),
  "case-quest": buildEvent({
    slug: "case-quest",
    title: "CASE QUEST",
    track: "Strategy & Case",
    description:
      "Step into the C-suite. Analyze a real-world corporate expansion, turnaround, or market-entry crisis designed with consulting partners and defend your structured recommendation.",
    teamSize: "2 – 4",
    prizePool: "₹1,20,000",
    registered: "1,050",
    category: "Management & Strategy Case",
    round1Desc: "Submit a crisp 6-slide strategic deck addressing the preliminary market sizing and core diagnosis.",
    round2Desc: "Top teams receive the extended data room and build an executive implementation roadmap.",
    finaleDesc: "Present live to consulting principals and corporate strategy leaders during E-Summit'27.",
    judgingCriteria: ["MECE Problem Structuring", "Quantitative Rigor", "Implementation Feasibility", "Boardroom Delivery"],
  }),
  "market-sphere": buildEvent({
    slug: "market-sphere",
    title: "MARKET SPHERE",
    track: "Finance & Markets",
    description:
      "High-intensity simulated capital markets and portfolio strategy arena. React to real-time macro shocks, earnings surprises, and news flashes to outperform the street.",
    teamSize: "1 – 3",
    prizePool: "₹1,00,000",
    registered: "940",
    category: "Finance & Trading Simulation",
    round1Desc: "Online financial aptitude, valuation fundamentals, and macro-strategy screening round.",
    round2Desc: "Multi-session virtual trading round testing risk-adjusted returns and hedging discipline.",
    finaleDesc: "Live floor trading & investment thesis defense on campus at IIT Roorkee.",
    judgingCriteria: ["Risk-Adjusted Alpha", "Valuation Thesis Depth", "Downside Protection", "Decision Speed Under Pressure"],
  }),
  dataforge: buildEvent({
    slug: "dataforge",
    title: "DATAFORGE",
    track: "Product & Tech",
    description:
      "Transform high-dimensional datasets into actionable business intelligence and ML models. Built for data scientists, ML engineers, and analytical problem solvers.",
    teamSize: "1 – 4",
    prizePool: "₹1,50,000",
    registered: "890",
    category: "Data Science & Applied AI",
    round1Desc: "Download the real-world challenge dataset and submit model predictions + reproducible notebook.",
    round2Desc: "Leaderboard finalists refine model explainability and translate insights into product decisions.",
    finaleDesc: "Present architecture, feature engineering, and business ROI live at E-Summit'27.",
    judgingCriteria: ["Model Performance & Generalization", "Feature Engineering Rigor", "Business Interpretability", "Engineering Cleanliness"],
  }),
  "bid-and-build": buildEvent({
    slug: "bid-and-build",
    title: "BID & BUILD",
    track: "Finance & Markets",
    description:
      "A high-energy live auction meets venture building. Bid strategically on talent, tech stacks, distribution channels, and mystery assets to assemble the highest-value company.",
    teamSize: "2 – 4",
    prizePool: "₹80,000",
    registered: "760",
    category: "Auction & Capital Strategy",
    round1Desc: "Fast-paced online strategy & business valuation quiz to qualify for the live auction floor.",
    round2Desc: "Prepare bidding strategies and asset synergy blueprints ahead of the summit floor.",
    finaleDesc: "Live high-stakes paddle auction & venture pitch on campus at IIT Roorkee.",
    judgingCriteria: ["Capital Discipline", "Asset Synergy", "Strategic Pivoting", "Final Venture Valuation"],
  }),
  "product-teardown": buildEvent({
    slug: "product-teardown",
    title: "PRODUCT TEARDOWN",
    track: "Product & Tech",
    description:
      "Dissect a category-leading consumer or SaaS product, diagnose activation & retention bottlenecks, and design high-leverage feature experiments backed by crisp wireframes.",
    teamSize: "1 – 3",
    prizePool: "₹90,000",
    registered: "680",
    category: "Product Management",
    round1Desc: "Submit a structured teardown deck covering user personas, funnel friction, and prioritized fixes.",
    round2Desc: "Shortlisted PMs refine clickable prototypes, north-star metrics, and A/B test plans.",
    finaleDesc: "Defend your product roadmap in front of Senior PMs and Heads of Product at IIT Roorkee.",
    judgingCriteria: ["User Empathy & Research", "Prioritization & Metrics", "UX/UI Wireframe Clarity", "Business Impact"],
  }),
  "build-your-brand": buildEvent({
    slug: "build-your-brand",
    title: "BUILD YOUR BRAND",
    track: "Strategy & Case",
    description:
      "From positioning and visual identity to launch-week virality—build a full-funnel brand playbook for a disruptive new product entering a crowded Indian market.",
    teamSize: "2 – 4",
    prizePool: "₹75,000",
    registered: "610",
    category: "Brand & Growth Marketing",
    round1Desc: "Craft brand positioning, ICP narrative, and a creative launch campaign blueprint.",
    round2Desc: "Shortlisted teams build mock creatives, channel mix, and CAC/LTV growth projections.",
    finaleDesc: "Live creative pitch in front of D2C founders and brand marketing leaders at IIT Roorkee.",
    judgingCriteria: ["Differentiated Positioning", "Creative Originality", "Channel & Budget Logic", "Storytelling Power"],
  }),
  "b-plan-competition": buildEvent({
    slug: "b-plan-competition",
    title: "CAMPUS FOUNDERS CUP",
    track: "Startup & Pitch",
    description:
      "Exclusively designed to spotlight student-led startups building out of dorms and labs across India. Win grant capital, AWS/cloud credits, and fast-track Startup Expo visibility.",
    teamSize: "2 – 5",
    prizePool: "₹1,50,000 + Credits",
    registered: "820",
    category: "Student Startup Launchpad",
    round1Desc: "Submit your startup overview, campus build story, and product prototype or early customer feedback.",
    round2Desc: "Selected campus founders join E-Cell IITR mentorship sprints to sharpen GTM and investor readiness.",
    finaleDesc: "Showcase and pitch live at E-Summit'27 with priority visibility to visiting micro-funds.",
    judgingCriteria: ["Builder Grit & Execution", "Real Customer Validation", "Product Differentiation", "Growth Trajectory"],
  }),
};

export const DEFAULT_EVENT: EventDetails = EVENTS.ideastorm;

export function getEventDetails(slug: string): EventDetails {
  if (EVENTS[slug]) return EVENTS[slug];
  const fallback = EVENT_LIST.find((e) => e.slug === slug);
  if (fallback) {
    return buildEvent({
      slug: fallback.slug,
      title: fallback.title.toUpperCase(),
      track: fallback.track,
      description: fallback.tagline,
      teamSize: fallback.teamSize,
      prizePool: fallback.prizePool,
      registered: fallback.registered,
      category: fallback.track,
      round1Desc: "Submit your entry online to qualify for the national shortlist.",
      round2Desc: "Shortlisted finalists refine their pitch and strategy with E-Summit mentors.",
      finaleDesc: "Compete live on campus at IIT Roorkee during 29–31 January 2027.",
      judgingCriteria: ["Originality", "Execution Rigor", "Feasibility", "Presentation"],
    });
  }
  return DEFAULT_EVENT;
}
