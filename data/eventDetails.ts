// Rich per-event details keyed by slug, aligned with E-Summit'27 (29–31 Jan 2027, IIT Roorkee).
// Banners come from data/eventMedia.ts.
import { getEventMedia } from "@/data/eventMedia";
import { getEventUnstopUrl } from "@/data/eventLinks";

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
    note?: string;
    stats: EventStat[];
  };
}

const FINALE_DATES = "29 – 31 Jan 2027";

function buildEvent(config: {
  slug: string;
  title: string;
  track: string;
  description: string;
  mode: string;
  teamSize: string;
  eligibility: string;
  participation: string;
  eligibilityList: string[];
  prizePool: string;
  prizes: EventPrize[];
  registered: string;
  deadline: string;
  stages: EventStage[];
}): EventDetails {
  return {
    slug: config.slug,
    title: config.title,
    track: config.track,
    description: config.description,
    banner: { src: getEventMedia(config.slug).banner, alt: `${config.title} — E-Summit'27 IIT Roorkee` },
    meta: [
      { icon: `${ED_ICONS}/icon-map-pin.svg`, label: config.mode },
      { icon: `${ED_ICONS}/icon-tag.svg`, label: config.track },
      { icon: `${ED_ICONS}/icon-calendar.svg`, label: `Finale: ${FINALE_DATES} · IIT Roorkee` },
    ],
    keyInfo: [
      { icon: `${ED_ICONS}/icon-map-pin-lg.svg`, label: "MODE", value: config.mode },
      { icon: `${ED_ICONS}/icon-users-lg.svg`, label: "TEAM SIZE", value: `${config.teamSize} members` },
      { icon: `${ED_ICONS}/icon-calendar-lg.svg`, label: "ELIGIBILITY", value: config.eligibility },
      { icon: `${ED_ICONS}/icon-tag-lg.svg`, label: "PARTICIPATION", value: config.participation },
    ],
    eligibility: config.eligibilityList,
    prizes: config.prizes,
    stages: config.stages,
    judgingCriteria: [],
    detailsNote: "Complete problem statement, rulebook, and submission guidelines are hosted on Unstop.",
    detailsLinkLabel: "View official rulebook",
    unstopUrl: getEventUnstopUrl(config.slug),
    register: {
      daysLeft: `REGISTRATIONS CLOSE ${config.deadline}`,
      heading: "Ready to build & compete?",
      ctaLabel: "Register Now",
      moreInfoLabel: "View listing on Unstop",
      shareLabel: "Share with your team",
      stats: [
        { icon: `${ED_ICONS}/icon-user.svg`, label: "Registered", value: config.registered },
        { icon: `${ED_ICONS}/icon-clock.svg`, label: "Deadline", value: config.deadline },
        { icon: `${ED_ICONS}/icon-calendar.svg`, label: "Finale", value: FINALE_DATES },
        { icon: `${ED_ICONS}/icon-users.svg`, label: "Team size", value: config.teamSize },
        { icon: `${ED_ICONS}/icon-tag.svg`, label: "Prizes", value: config.prizePool },
      ],
    },
  };
}

const HYBRID = "Hybrid (Online + Offline)";
const CROSS_COLLEGE = "Cross-college teams allowed";
const STUDENT_ELIGIBILITY_LIST = [
  "Open to students from all colleges",
  "Open to all disciplines",
  "Cross-college teams allowed",
  "No prior experience required",
];
const DEADLINE_26_DEC = "26 Dec 2026, 11:59 PM IST";

function prizePoolCard(): EventPrize {
  return { label: "PRIZE POOL", value: "₹80,000", caption: "Shared by the top 3 teams" };
}

export const EVENTS: Record<string, EventDetails> = {
  "mind-the-product": buildEvent({
    slug: "mind-the-product",
    title: "MIND THE PRODUCT",
    track: "Product Management",
    description:
      "Mind The Product (MTP) is a flagship competition of E-Summit'27, IIT Roorkee, designed to bring together aspiring product managers, innovators, and problem-solvers from across the country. The competition challenges participants to tackle real-world product management problems through research, strategic thinking, creativity, and innovation. With industry-backed problem statements, participants get an opportunity to develop practical product solutions and showcase their strategic abilities.",
    mode: HYBRID,
    teamSize: "3 – 5",
    eligibility: "All colleges & disciplines · No prior experience required",
    participation: CROSS_COLLEGE,
    eligibilityList: STUDENT_ELIGIBILITY_LIST,
    prizePool: "₹80,000",
    prizes: [
      prizePoolCard(),
      { label: "OPPORTUNITIES", value: "PIOs", caption: "Cash prizes & goodies for the winners" },
      { label: "RECOGNITION", value: "Certificates", caption: "Participation certificates" },
    ],
    registered: "980",
    deadline: DEADLINE_26_DEC,
    stages: [
      {
        round: "ROUND 1",
        title: "Online Quiz",
        status: "REGISTRATIONS OPEN",
        active: true,
        description:
          "An online eliminator round designed to evaluate participants' foundational business knowledge, aptitude, and analytical thinking. Teams will be shortlisted based on their performance in the quiz.",
        date: "25 – 27 Dec 2026",
      },
      {
        round: "ROUND 2",
        title: "Abstract / Solution Deck Submission",
        status: "UPCOMING",
        active: false,
        description:
          "Shortlisted teams will receive an industry-backed product management problem statement and must submit a presentation proposing their solution.",
        date: "29 Dec 2026 – 3 Jan 2027",
      },
      {
        round: "ROUND 3",
        title: "Grand Finale: On-Campus Presentation",
        status: "ON CAMPUS",
        active: false,
        description:
          "Shortlisted teams will be invited to IIT Roorkee during E-Summit'27 to present their proposed product solutions before a panel of industry experts and company representatives. Teams must bring their final presentation decks for the offline pitch.",
        date: `${FINALE_DATES} · IIT Roorkee`,
      },
    ],
  }),
  ideastorm: buildEvent({
    slug: "ideastorm",
    title: "IDEASTORM",
    track: "Entrepreneurship",
    description:
      "IdeaStorm is a flagship entrepreneurship competition of E-Summit'27, IIT Roorkee, designed to provide a platform for aspiring entrepreneurs, innovators, and visionaries to transform their ideas into impactful business ventures. The competition challenges participants to identify real-world problems, develop innovative solutions, and build viable business models. Through multiple stages of idea evaluation, mentorship, and pitching, participants get an opportunity to present their entrepreneurial vision before industry experts, investors, and experienced professionals.",
    mode: HYBRID,
    teamSize: "2 – 5",
    eligibility: "School, UG & PG students, working professionals · All disciplines",
    participation: CROSS_COLLEGE,
    eligibilityList: [
      "School Students",
      "Undergraduate & Postgraduate Students",
      "Working Professionals",
      "Participants from all academic disciplines",
      "Cross-college teams allowed",
      "No prior entrepreneurial experience required",
    ],
    prizePool: "₹80,000",
    prizes: [
      prizePoolCard(),
      { label: "OPPORTUNITIES", value: "PIOs & Funding", caption: "Pre-Placement Interviews & potential investment for your idea" },
      { label: "RECOGNITION", value: "Finalist Certificates", caption: "Prizes & certificates released within 50 days of the event" },
    ],
    registered: "1,480",
    deadline: "18 Dec 2026, 11:59 PM IST",
    stages: [
      {
        round: "ROUND 1",
        title: "Registration & Abstract Submission",
        status: "REGISTRATIONS OPEN",
        active: true,
        description:
          "Teams submit an abstract of their business idea along with their team details through Unstop. The abstract must be submitted as a PDF and should clearly explain the proposed idea and its purpose.",
        date: "17 – 19 Dec 2026",
      },
      {
        round: "ROUND 2",
        title: "Business Model Canvas (BMC) Submission",
        status: "UPCOMING",
        active: false,
        description:
          "Shortlisted teams prepare and submit a Business Model Canvas (PDF) that clearly explains their business idea and its execution plan. Plagiarism of any sort will lead to disqualification. Shortlisted teams may also opt for mentorship opportunities.",
        date: "21 – 25 Dec 2026",
      },
      {
        round: "ROUND 3",
        title: "Live Pitching Round (Online)",
        status: "UPCOMING",
        active: false,
        description:
          "Shortlisted teams pitch their business ideas before a panel of judges through a scheduled online meeting. Each team gets 5–7 minutes to present their business concept and explain its potential.",
        date: "27 – 31 Dec 2026",
      },
      {
        round: "FINAL ROUND",
        title: "Grand Finale: Offline Pitching",
        status: "ON CAMPUS",
        active: false,
        description:
          "The top shortlisted teams present their business ideas before industry leaders, investors, and experienced professionals at E-Summit'27, IIT Roorkee — showcasing their entrepreneurial vision, receiving expert feedback, and exploring potential on-the-spot investment opportunities.",
        date: `${FINALE_DATES} · IIT Roorkee`,
      },
    ],
  }),
  "case-quest": buildEvent({
    slug: "case-quest",
    title: "CASE QUEST",
    track: "Business Case Study",
    description:
      "Case Quest is a flagship business case study competition of E-Summit'27, IIT Roorkee, designed to bring together aspiring consultants, business enthusiasts, and problem-solvers from across the country. The competition challenges participants to analyze real-world business scenarios, identify key challenges, and develop innovative and practical solutions through strategic thinking and analytical reasoning. It provides a platform to showcase consulting abilities, foster collaboration and creativity, and develop practical, industry-ready problem-solving skills.",
    mode: HYBRID,
    teamSize: "3 – 5",
    eligibility: "All colleges & disciplines · No prior experience required",
    participation: CROSS_COLLEGE,
    eligibilityList: STUDENT_ELIGIBILITY_LIST,
    prizePool: "₹80,000",
    prizes: [
      prizePoolCard(),
      { label: "OPPORTUNITIES", value: "PIOs", caption: "Cash prizes & goodies for the winners" },
      { label: "RECOGNITION", value: "Finalist Certificates", caption: "National Finalist Certificates for finalists" },
    ],
    registered: "1,050",
    deadline: DEADLINE_26_DEC,
    stages: [
      {
        round: "ROUND 1",
        title: "Online Quiz",
        status: "REGISTRATIONS OPEN",
        active: true,
        description:
          "An online eliminator round evaluating business knowledge, aptitude, analytical abilities, and problem-solving skills: 40 MCQs (20 business-based, 20 aptitude-based) to be attempted within 30 minutes. Teams are shortlisted based on their quiz performance, and only the team leader can attempt the quiz.",
        date: "25 – 27 Dec 2026",
      },
      {
        round: "ROUND 2",
        title: "Abstract Submission",
        status: "UPCOMING",
        active: false,
        description:
          "Shortlisted teams receive a business case problem statement and submit a 3–5-slide presentation (excluding introduction and conclusion slides) in PDF format. The abstract should address the proposed solution, feasibility and impact, and uniqueness and innovation.",
        date: "29 Dec 2026 – 3 Jan 2027",
      },
      {
        round: "ROUND 3",
        title: "Grand Finale: On-Campus Presentation",
        status: "ON CAMPUS",
        active: false,
        description:
          "Shortlisted teams will be invited to IIT Roorkee during E-Summit'27 to present their proposed solutions before a panel of judges and industry experts, pitching their strategies offline and demonstrating their creativity, feasibility, and potential impact.",
        date: `${FINALE_DATES} · IIT Roorkee`,
      },
    ],
  }),
  dataforge: buildEvent({
    slug: "dataforge",
    title: "DATAFORGE",
    track: "AI / ML Innovation",
    description:
      "DataForge is a flagship AI/ML innovation challenge of E-Summit'27, IIT Roorkee, designed to bring together aspiring data scientists, AI/ML enthusiasts, coders, and problem-solvers from across the country. The competition challenges participants to tackle real-world problems through data analysis, machine learning, deep learning, and artificial intelligence. From analyzing datasets to building deployable machine-learning models, participants get an opportunity to experience the complete lifecycle of AI product development and showcase their technical and analytical abilities.",
    mode: HYBRID,
    teamSize: "2 – 5",
    eligibility: "All colleges & disciplines · Beginners welcome",
    participation: CROSS_COLLEGE,
    eligibilityList: [
      "Open to students from all colleges",
      "Open to all disciplines",
      "Cross-college teams allowed",
      "No prior AI/ML experience required — beginners are welcome",
    ],
    prizePool: "₹80,000",
    prizes: [
      prizePoolCard(),
      { label: "OPPORTUNITIES", value: "PIOs", caption: "Cash prizes & goodies for the winners" },
      { label: "RECOGNITION", value: "Finalist Certificates", caption: "National Finalist Certificates for finalists" },
    ],
    registered: "890",
    deadline: DEADLINE_26_DEC,
    stages: [
      {
        round: "ROUND 1",
        title: "Online Quiz",
        status: "REGISTRATIONS OPEN",
        active: true,
        description:
          "An online eliminator round evaluating foundational knowledge of machine learning, data, coding, and analytical reasoning: 30 MCQs (20 AI/ML and coding fundamentals, 10 aptitude). Teams are evaluated on accuracy and time taken, and only the team leader can attempt the quiz on behalf of the team.",
        date: "25 – 27 Dec 2026",
      },
      {
        round: "ROUND 2",
        title: "Abstract Submission",
        status: "UPCOMING",
        active: false,
        description:
          "Shortlisted teams receive an AI/ML-based problem statement and submit an abstract covering problem understanding, proposed AI/ML approach, dataset understanding and assumptions, model architecture or pipeline, expected output, feasibility, impact, and technical stack.",
        date: "29 Dec 2026 – 3 Jan 2027",
      },
      {
        round: "ROUND 3",
        title: "Grand Finale: 24-Hour On-Campus Hackathon",
        status: "ON CAMPUS",
        active: false,
        description:
          "Shortlisted teams take on a full-scale AI/ML problem statement in an intensive 24-hour offline hackathon at IIT Roorkee — performing data cleaning and EDA, building ML/DL models, and creating APIs or dashboards — then present their solutions through live demonstrations before a panel of expert judges.",
        date: `${FINALE_DATES} · IIT Roorkee`,
      },
    ],
  }),
  productathon: buildEvent({
    slug: "productathon",
    title: "PRODUCTATHON",
    track: "Product Building",
    description:
      "Productathon is a flagship product-building competition of E-Summit'27, IIT Roorkee, designed to bring together aspiring product builders, AI/ML enthusiasts, innovators, and problem-solvers from across the country. The competition challenges participants to tackle real-world problems through technical innovation, strategic thinking, and product development. From understanding problem statements to designing solutions and building functional prototypes, participants get an opportunity to experience the complete product development journey and showcase their technical and creative abilities.",
    mode: HYBRID,
    teamSize: "3 – 5",
    eligibility: "All colleges & disciplines · No prior experience required",
    participation: CROSS_COLLEGE,
    eligibilityList: STUDENT_ELIGIBILITY_LIST,
    prizePool: "₹80,000",
    prizes: [
      prizePoolCard(),
      { label: "OPPORTUNITIES", value: "PIOs", caption: "Cash prizes, swags & exclusive developer-tool access" },
      { label: "RECOGNITION", value: "Finalist Certificates", caption: "National Finalist Certificates for finalists" },
    ],
    registered: "1,320",
    deadline: DEADLINE_26_DEC,
    stages: [
      {
        round: "ROUND 1",
        title: "Online Quiz",
        status: "REGISTRATIONS OPEN",
        active: true,
        description:
          "An online eliminator round evaluating foundational knowledge of technology, AI/ML, and aptitude, along with analytical and technical problem-solving: 40 MCQs (20 technical, 20 aptitude). Teams are evaluated on accuracy and time taken, and only the team leader can attempt the quiz on behalf of the team.",
        date: "25 – 27 Dec 2026",
      },
      {
        round: "ROUND 2",
        title: "Abstract Submission",
        status: "UPCOMING",
        active: false,
        description:
          "Shortlisted teams receive a problem statement and submit a 1–2-page abstract covering problem understanding, proposed solution, technical stack and system architecture, feasibility, innovation, and potential impact.",
        date: "29 Dec 2026 – 3 Jan 2027",
      },
      {
        round: "ROUND 3",
        title: "Grand Finale: 24-Hour On-Campus Hackathon",
        status: "ON CAMPUS",
        active: false,
        description:
          "Shortlisted teams develop and refine their product prototypes in an intensive 24-hour offline hackathon at IIT Roorkee, then showcase their products through live demonstrations before a panel of expert judges.",
        date: `${FINALE_DATES} · IIT Roorkee`,
      },
    ],
  }),
  "coming-soon": {
    slug: "coming-soon",
    title: "COMING SOON",
    track: "To Be Announced",
    description:
      "A new E-Summit'27 competition is on its way. Format, rounds, and prizes will be revealed soon — stay tuned for the announcement.",
    banner: { src: getEventMedia("coming-soon").banner, alt: "Coming Soon — E-Summit'27 IIT Roorkee" },
    meta: [
      { icon: `${ED_ICONS}/icon-tag.svg`, label: "To Be Announced" },
      { icon: `${ED_ICONS}/icon-calendar.svg`, label: `E-Summit'27 · ${FINALE_DATES} · IIT Roorkee` },
    ],
    keyInfo: [
      { icon: `${ED_ICONS}/icon-map-pin-lg.svg`, label: "MODE", value: "Coming Soon" },
      { icon: `${ED_ICONS}/icon-users-lg.svg`, label: "TEAM SIZE", value: "Coming Soon" },
      { icon: `${ED_ICONS}/icon-calendar-lg.svg`, label: "ELIGIBILITY", value: "Coming Soon" },
      { icon: `${ED_ICONS}/icon-tag-lg.svg`, label: "PARTICIPATION", value: "Coming Soon" },
    ],
    eligibility: [],
    prizes: [
      { label: "PRIZE POOL", value: "Coming Soon", caption: "To be announced" },
      { label: "OPPORTUNITIES", value: "Coming Soon", caption: "To be announced" },
      { label: "RECOGNITION", value: "Coming Soon", caption: "To be announced" },
    ],
    stages: [
      {
        round: "COMING SOON",
        title: "Rounds Coming Soon",
        status: "COMING SOON",
        active: true,
        description: "The competition structure and timeline will be announced soon.",
        date: "To be announced",
      },
    ],
    judgingCriteria: [],
    detailsNote: "Full details for this competition will be announced soon.",
    detailsLinkLabel: "Visit Unstop",
    unstopUrl: getEventUnstopUrl("coming-soon"),
    register: {
      daysLeft: "COMING SOON",
      heading: "Coming Soon",
      ctaLabel: "Sign Up for E-Summit'27",
      note: "Registrations for this competition will open soon. Sign up for E-Summit'27 to stay updated.",
      moreInfoLabel: "View E-Summit'27 on Unstop",
      shareLabel: "Share with your team",
      stats: [
        { icon: `${ED_ICONS}/icon-calendar.svg`, label: "Summit", value: FINALE_DATES },
        { icon: `${ED_ICONS}/icon-users.svg`, label: "Team size", value: "Coming Soon" },
        { icon: `${ED_ICONS}/icon-tag.svg`, label: "Prizes", value: "Coming Soon" },
      ],
    },
  },
};

export const DEFAULT_EVENT: EventDetails = EVENTS.ideastorm;

export function getEventDetails(slug: string): EventDetails {
  return EVENTS[slug] ?? DEFAULT_EVENT;
}
