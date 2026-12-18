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
  "Access to all keynote speaker sessions",
  "Entry to flagship & fun events",
  "Startup exhibition & food carnival access",
  "Internship fair access",
  "Stand-up comedy nights",
  "Welcome kit & goodies",
  "Common accommodation for 3 days",
  "Access to curated workshops",
  "Food: 3 meals per day",
  "Hospitality kit",
  "Professional kit & exclusive goodies",
  "Exclusive merchandise (T-shirt)",
  "Access to networking lounge",
  "Exclusive chance to Pitch on Wheels (selection-based)",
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
    price: "₹1,799",
    originalPrice: "₹2,299",
    ctaLabel: "Get Standard Pass",
    featured: false,
    tierTone: "cobalt",
    features: featuresUpTo(6),
  },
  {
    id: "professional",
    badge: "MOST POPULAR",
    name: "Professional",
    tagline: "For ambitious builders & aspiring founders",
    price: "₹3,999",
    originalPrice: "₹4,999",
    ctaLabel: "Get Professional Pass",
    featured: true,
    tierTone: "flagship",
    features: featuresUpTo(FEATURE_LABELS.length),
  },
  {
    id: "premium",
    badge: "WORKSHOPS INCLUDED",
    name: "Premium",
    tagline: "For founders, operators & professionals",
    price: "₹2,999",
    originalPrice: "₹3,499",
    ctaLabel: "Get Premium Pass",
    featured: false,
    tierTone: "gold",
    features: featuresUpTo(10),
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
  price: "₹19,999",
  originalPrice: "₹24,999",
  priceUnit: "/ startup",
  ctaLabel: "Apply for Exhibitor Stall",
  note: "Curated cohort · Subject to shortlisting",
};
