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

export function buildSmartPayUrl(
  baseUrl: string,
  user: { fullName?: string; email?: string; phone?: string },
): string {
  try {
    const url = new URL(baseUrl);
    if (user.fullName?.trim()) url.searchParams.set("name", user.fullName.trim());
    if (user.email?.trim()) {
      const cleanEmail = user.email.trim().toLowerCase();
      url.searchParams.set("email", cleanEmail);
      url.searchParams.set("e-summit_registered_email_id", cleanEmail);
    }
    if (user.phone) {
      const digits = user.phone.replace(/\D/g, "").slice(-10);
      if (digits.length === 10) url.searchParams.set("phone", digits);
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
    features: featuresUpTo(6),
  },
  {
    id: "professional",
    badge: "MOST POPULAR",
    name: "Professional",
    backendPlanName: "Professional Pass",
    tagline: "For ambitious builders & aspiring founders",
    price: "₹3,999",
    priceAmount: 3999,
    originalPrice: "₹4,999",
    ctaLabel: "Get Professional Pass",
    featured: true,
    tierTone: "flagship",
    smartPayUrl: "https://smartpay.easebuzz.in/161962/5dce6f2585fd4e6084efbf2670deb91d",
    features: featuresUpTo(FEATURE_LABELS.length),
  },
  {
    id: "premium",
    badge: "WORKSHOPS INCLUDED",
    name: "Premium",
    backendPlanName: "Premium Student Pass",
    tagline: "For founders, operators & professionals",
    price: "₹2,999",
    priceAmount: 2999,
    originalPrice: "₹3,499",
    ctaLabel: "Get Premium Pass",
    featured: false,
    tierTone: "gold",
    smartPayUrl: "https://smartpay.easebuzz.in/161962/b9ca44b1dc164626a85811523c4d1d5d",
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
  priceAmount: 19999,
  originalPrice: "₹24,999",
  priceUnit: "/ startup",
  ctaLabel: "Get Startup Expo Pass",
  note: "Direct Easebuzz SmartPay checkout · Instant stall registration",
  smartPayUrl: "https://smartpay.easebuzz.in/161962/9bf2761597f0448ea3c061cccd03f93e",
};
