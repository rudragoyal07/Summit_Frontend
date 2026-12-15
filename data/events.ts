// E-Summit'27 Competitions & Flagship Events catalog.
import { getEventMedia } from "@/data/eventMedia";
export type EventTrack = "Flagship" | "Startup & Pitch" | "Product & Tech" | "Strategy & Case" | "Finance & Markets" | "To Be Announced";

export interface Event {
  slug: string;
  title: string;
  track: EventTrack;
  tagline: string;
  prizePool: string;
  teamSize: string;
  registered: string;
  status: "Registrations Open" | "Live Soon" | "Flagship";
  featured?: boolean;
  accentFrom: string;
  accentTo: string;
  image: string;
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
    registered: "1,480",
    status: "Flagship",
    featured: true,
    accentFrom: "#0f2978",
    accentTo: "#4a84ff",
    image: getEventMedia("ideastorm").cardImage,
  },
  {
    slug: "productathon",
    title: "Productathon",
    track: "Product & Tech",
    tagline: "Flagship product-building competition culminating in a 24-hour on-campus hackathon.",
    prizePool: "₹80,000",
    teamSize: "3 – 5",
    registered: "1,320",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#122659",
    accentTo: "#36b6ff",
    image: getEventMedia("productathon").cardImage,
  },
  {
    slug: "case-quest",
    title: "Case Quest",
    track: "Strategy & Case",
    tagline: "Flagship business case study competition for aspiring consultants and strategic problem-solvers.",
    prizePool: "₹80,000",
    teamSize: "3 – 5",
    registered: "1,050",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#0b2d4d",
    accentTo: "#2d9cdb",
    image: getEventMedia("case-quest").cardImage,
  },
  {
    slug: "dataforge",
    title: "DataForge",
    track: "Product & Tech",
    tagline: "Flagship AI/ML innovation challenge culminating in a 24-hour on-campus hackathon.",
    prizePool: "₹80,000",
    teamSize: "2 – 5",
    registered: "890",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#0d1f66",
    accentTo: "#598cff",
    image: getEventMedia("dataforge").cardImage,
  },
  {
    slug: "mind-the-product",
    title: "Mind The Product",
    track: "Product & Tech",
    tagline: "Flagship product management competition built around industry-backed problem statements.",
    prizePool: "₹80,000",
    teamSize: "3 – 5",
    registered: "980",
    status: "Registrations Open",
    featured: true,
    accentFrom: "#122659",
    accentTo: "#3f9cff",
    image: getEventMedia("mind-the-product").cardImage,
  },
  {
    slug: "coming-soon",
    title: "Coming Soon",
    track: "To Be Announced",
    tagline: "A new E-Summit'27 competition is on its way. Details will be revealed soon.",
    prizePool: "To be announced",
    teamSize: "To be announced",
    registered: "",
    status: "Live Soon",
    accentFrom: "#10235c",
    accentTo: "#5e9dff",
    image: getEventMedia("coming-soon").cardImage,
  },
];
