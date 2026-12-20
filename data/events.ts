// E-Summit'27 Competitions & Flagship Events catalog.
import type { EventSlug } from "@/data/eventLinks";
export type EventTrack = "Flagship" | "Startup & Pitch" | "Product & Tech" | "Strategy & Case" | "Finance & Markets";

export interface Event {
  slug: EventSlug;
  title: string;
  track: EventTrack;
  tagline: string;
  prizePool: string;
  teamSize: string;
  status: "Registrations Open" | "Flagship";
  featured?: boolean;
  accentFrom: string;
  accentTo: string;
}

export const EVENT_TRACKS: ("All" | EventTrack)[] = [
  "All",
  "Flagship",
  "Startup & Pitch",
  "Product & Tech",
  "Strategy & Case",
];

export const EVENTS: Event[] = [
  {
    slug: "ideastorm",
    title: "IdeaStorm",
    track: "Flagship",
    tagline: "Flagship entrepreneurship competition turning bold ideas into viable, investable business ventures.",
    prizePool: "₹80,000",
    teamSize: "2 – 5",
    status: "Flagship",
    featured: true,
    accentFrom: "#0f2978",
    accentTo: "#4a84ff",
  },
  {
    slug: "mind-the-product",
    title: "Mind The Product (MTP)",
    track: "Product & Tech",
    tagline: "Flagship product management competition built around industry-backed problem statements.",
    prizePool: "₹80,000",
    teamSize: "3 – 5",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#122659",
    accentTo: "#3f9cff",
  },
  {
    slug: "case-quest",
    title: "Case Quest",
    track: "Strategy & Case",
    tagline: "Flagship business case study competition for aspiring consultants and strategic problem-solvers.",
    prizePool: "₹80,000",
    teamSize: "3 – 5",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#0b2d4d",
    accentTo: "#2d9cdb",
  },
  {
    slug: "dataforge",
    title: "DataForge",
    track: "Product & Tech",
    tagline: "Flagship AI/ML innovation challenge culminating in a 24-hour on-campus hackathon.",
    prizePool: "₹80,000",
    teamSize: "2 – 5",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#0d1f66",
    accentTo: "#598cff",
  },
  {
    slug: "productathon",
    title: "Productathon",
    track: "Product & Tech",
    tagline: "Flagship product-building competition culminating in a 24-hour on-campus hackathon.",
    prizePool: "₹80,000",
    teamSize: "3 – 5",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#122659",
    accentTo: "#36b6ff",
  },
  {
    slug: "build-and-break",
    title: "Build & Break",
    track: "Product & Tech",
    tagline: "Build an AI assistant with KageX and put its security to the test.",
    prizePool: "₹80,000",
    teamSize: "2 – 4",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#10235c",
    accentTo: "#5e9dff",
  },
];
