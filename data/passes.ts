// Passes page content: 3 delegate tiers, Startup Expo Exhibitor Pass, and On-Campus Accommodation highlight.
// NOTE: Group passes / group discounts are intentionally excluded per E-Summit'27 policy.
import { ROUTES } from "@/lib/routes";

export type PassId = "standard" | "professional" | "premium" | "startup-expo";

export interface PassFeature {
  label: string;
  included: boolean;
}

export interface Pass {
  id: PassId;
  badge: string;
  name: string;
  tagline: string;
  price: string;
  originalPrice: string;
  ctaLabel: string;
  featured: boolean;
  tierTone: "cobalt" | "flagship" | "gold";
  features: PassFeature[];
}

export function passSignupHref(id: PassId): string {
  return `${ROUTES.signup}?pass=${id}`;
}

const FEATURE_LABELS = [
  "Access to all keynote & speaker sessions",
  "Full entry to Startup Expo & Internship Fair",
  "E-Summit'27 welcome kit & official merch",
  "On-campus accommodation support at IIT Roorkee",
  "Hands-on workshops (2 of choice)",
  "Unlimited access to all workshops",
  "Networking Lounge & investor meetups",
  "Reserved front-row keynote seating",
  "Exclusive Founders & Speakers Gala Dinner",
] as const;

function featuresUpTo(count: number): PassFeature[] {
  return FEATURE_LABELS.map((label, i) => ({ label, included: i < count }));
}

export const PASSES: Pass[] = [
  {
    id: "standard",
    badge: "EXPLORER",
    name: "Standard",
    tagline: "For students & first-time builders",
    price: "₹999",
    originalPrice: "₹1,299",
    ctaLabel: "Get Standard Pass",
    featured: false,
    tierTone: "cobalt",
    features: featuresUpTo(3),
  },
  {
    id: "professional",
    badge: "MOST POPULAR",
    name: "Professional",
    tagline: "For ambitious builders & aspiring founders",
    price: "₹1,999",
    originalPrice: "₹2,499",
    ctaLabel: "Get Professional Pass",
    featured: true,
    tierTone: "flagship",
    features: featuresUpTo(7),
  },
  {
    id: "premium",
    badge: "CITADEL ALL-ACCESS",
    name: "Premium",
    tagline: "For founders, operators & professionals",
    price: "₹3,499",
    originalPrice: "₹4,499",
    ctaLabel: "Get Premium Pass",
    featured: false,
    tierTone: "gold",
    features: featuresUpTo(9),
  },
];

export const EXPO_PASS = {
  id: "startup-expo" as const,
  label: "[ FOR EXHIBITING STARTUPS ]",
  title: "Startup Expo – Exhibitor Pass",
  description:
    "Claim a dedicated showcase stall at IIT Roorkee's Startup Expo and put your product directly in front of 15,000+ attendees, 50+ active investors, and top engineering talent across 29–31 January 2027.",
  includes: [
    "3-day branded Expo stall",
    "2 Founder All-Access passes",
    "Investor Speed-Dating priority",
    "Internship Fair hiring booth access",
  ],
  price: "₹4,999",
  priceUnit: "/ startup",
  ctaLabel: "Apply for Exhibitor Stall",
  note: "Curated cohort · Subject to shortlisting",
};

export const ACCOMMODATION_HIGHLIGHT = {
  label: "[ ON-CAMPUS STAY · PROVIDED BY E-SUMMIT'27 ]",
  title: "Seamless On-Campus Accommodation at IIT Roorkee",
  description:
    "Travelling from outside Roorkee? Comfortable on-campus accommodation inside IIT Roorkee is arranged and provided directly by the E-Summit'27 hospitality team for all three days (29–31 Jan 2027).",
  highlights: [
    "Dedicated IIT Roorkee campus stay",
    "24/7 Hospitality & Check-in Desk",
    "Walking distance to Convocation Hall & Expo",
    "Safe, verified attendee lodging",
  ],
};
