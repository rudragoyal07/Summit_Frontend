// Home "Events" cards (Figma 410:2198): slug → /events/<slug>, title, registered count and card image.
export interface Event {
  slug: string;
  title: string;
  /** Display string exactly as in Figma, e.g. "1,240". */
  registered: string;
  image: string;
}

export const EVENTS: Event[] = [
  { slug: "startup-pitch-arena", title: "Startup Pitch Arena", registered: "1,240", image: "/images/home/event-brain.png" },
  { slug: "ideathon", title: "Ideathon", registered: "980", image: "/images/home/event-brain.png" },
  { slug: "bid-and-build", title: "Bid & Build", registered: "760", image: "/images/home/event-brain.png" },
  { slug: "case-study-challenge", title: "Case Study Challenge", registered: "1,050", image: "/images/home/event-brain.png" },
  { slug: "b-plan-competition", title: "B-Plan Competition", registered: "890", image: "/images/home/event-brain.png" },
  { slug: "product-teardown", title: "Product Teardown", registered: "640", image: "/images/home/event-brain.png" },
];
