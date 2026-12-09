// Passes page content: the three pass tiers, the Startup Expo exhibitor pass and the help strip (copy exactly as Figma 389:632).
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
  /** Highlighted "most popular" look: gradient bg, periwinkle border, blue glow, solid primary CTA, planet art. */
  featured: boolean;
  features: PassFeature[];
}

/** Signup link carrying the chosen pass so the signup flow can preselect it later. */
export function passSignupHref(id: PassId): string {
  return `${ROUTES.signup}?pass=${id}`;
}

const FEATURE_LABELS = [
  "Access to all keynote sessions",
  "Entry to the Startup Expo",
  "Networking zones",
  "E-Summit'27 kit & merch",
  "Workshop access (2 of choice)",
  "Access to all workshops",
  "Investor & founder meetups",
  "Reserved front-row seating",
  "Dinner with speakers",
] as const;

/** First `count` features are included, the rest are shown greyed out. */
function featuresUpTo(count: number): PassFeature[] {
  return FEATURE_LABELS.map((label, i) => ({ label, included: i < count }));
}

export const PASSES: Pass[] = [
  {
    id: "standard",
    badge: "STARTER",
    name: "Standard",
    tagline: "For students & first-timers",
    price: "₹999",
    originalPrice: "₹1,299",
    ctaLabel: "Buy Standard pass",
    featured: false,
    features: featuresUpTo(4),
  },
  {
    id: "professional",
    badge: "MOST POPULAR",
    name: "Professional",
    tagline: "For builders & aspiring founders",
    price: "₹1,999",
    originalPrice: "₹2,499",
    ctaLabel: "Buy Professional Pass",
    featured: true,
    features: featuresUpTo(7),
  },
  {
    id: "premium",
    badge: "ALL ACCESS",
    name: "Premium",
    tagline: "For founders & professionals",
    price: "₹3,499",
    originalPrice: "₹4,499",
    ctaLabel: "Buy Premium pass",
    featured: false,
    features: featuresUpTo(9),
  },
];

export const EXPO_PASS = {
  id: "startup-expo" as const,
  label: "[ FOR STARTUPS ]",
  title: "Startup Expo – Exhibitor Pass",
  description:
    "Get a stall at the Startup Expo and put your product in front of thousands of students, investors and founders across all three days.",
  includes: ["Expo stall for 3 days", "2 team passes", "Investor connect", "Listing on website"],
  price: "₹4,999",
  priceUnit: "/ startup",
  ctaLabel: "Apply for a stall",
  note: "Limited stalls · subject to approval",
};

export const PASSES_HELP = {
  title: "Coming as a group of 5 or more?",
  text: "Write to us for group discounts on any pass.",
  linkLabel: "Contact the team",
  href: "mailto:esummit@iitr.ac.in",
};
