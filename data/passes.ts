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
  backendPlanName: string;
  tagline: string;
  price: string;
  priceAmount: number;
  originalPrice: string;
  ctaLabel: string;
  featured: boolean;
  tierTone: "cobalt" | "flagship" | "gold";
  smartPayUrl?: string;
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

export function buildSmartPayUrl(
  baseUrl: string,
  user: { fullName?: string; email?: string; phone?: string },
): string {
  try {
    const url = new URL(baseUrl);
    if (user.fullName?.trim()) {
      url.searchParams.set("name", user.fullName.trim());
    }
    if (user.email?.trim()) {
      const cleanEmail = user.email.trim().toLowerCase();
      url.searchParams.set("email", cleanEmail);
      url.searchParams.set("e-summit_registered_email_id", cleanEmail);
    }
    if (user.phone) {
      const digits = user.phone.replace(/\D/g, "").slice(-10);
      if (digits.length === 10) {
        url.searchParams.set("phone", digits);
      }
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}

export const PASSES: Pass[] = [
  {
    id: "standard",
    badge: "EXPLORER",
    name: "Standard",
    backendPlanName: "Standard Student Pass",
    tagline: "For students & first-time builders",
    price: "₹1,799",
    priceAmount: 1799,
    originalPrice: "₹2,299",
    ctaLabel: "Get Standard Pass",
    featured: false,
    tierTone: "cobalt",
    smartPayUrl: "https://smartpay.easebuzz.in/161962/6ec1254e8b574df68b2ea896fa6867fe",
    features: featuresUpTo(3),
  },
  {
    id: "premium",
    badge: "MOST POPULAR",
    name: "Premium",
    backendPlanName: "Premium Student Pass",
    tagline: "For ambitious builders & aspiring founders",
    price: "₹2,999",
    priceAmount: 2999,
    originalPrice: "₹3,499",
    ctaLabel: "Get Premium Pass",
    featured: true,
    tierTone: "flagship",
    smartPayUrl: "https://smartpay.easebuzz.in/161962/b9ca44b1dc164626a85811523c4d1d5d",
    features: featuresUpTo(7),
  },
  {
    id: "professional",
    badge: "CITADEL ALL-ACCESS",
    name: "Professional",
    backendPlanName: "Professional Pass",
    tagline: "For founders, operators & working professionals",
    price: "₹3,999",
    priceAmount: 3999,
    originalPrice: "₹4,999",
    ctaLabel: "Get Professional Pass",
    featured: false,
    tierTone: "gold",
    smartPayUrl: "https://smartpay.easebuzz.in/161962/5dce6f2585fd4e6084efbf2670deb91d",
    features: featuresUpTo(9),
  },
];

export const EXPO_PASS = {
  id: "startup-expo" as const,
  label: "FOR EXHIBITING STARTUPS",
  title: "Startup Expo – Exhibitor Pass",
  description:
    "Claim a dedicated showcase stall at IIT Roorkee's Startup Expo and put your product directly in front of 15,000+ attendees, 50+ active investors, and top engineering talent across 29–31 January 2027.",
  includes: [
    "3-day branded Expo stall",
    "2 Founder All-Access passes",
    "Investor Speed-Dating priority",
    "Internship Fair hiring booth access",
  ],
  price: "₹14,999",
  priceAmount: 14999,
  originalPrice: "₹19,999",
  priceUnit: "/ startup",
  ctaLabel: "Get Startup Expo Pass",
  note: "Direct Easebuzz SmartPay checkout · Instant stall registration",
  smartPayUrl: "https://smartpay.easebuzz.in/161962/9bf2761597f0448ea3c061cccd03f93e",
};

export const ACCOMMODATION_HIGHLIGHT = {
  label: "ON-CAMPUS STAY · PROVIDED BY E-SUMMIT'27",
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
