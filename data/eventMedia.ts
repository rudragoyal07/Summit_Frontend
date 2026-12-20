import type { EventSlug } from "@/data/eventLinks";

// Use the event's own Unstop artwork. The portrait poster is from E-Cell IIT Roorkee.
interface EventMedia {
  cardImage: string;
  wideBanner?: string;
}

export const EVENT_MEDIA: Record<EventSlug, EventMedia> = {
  "ideastorm": {
    cardImage: "/images/event-details/ideastorm-card.png",
    wideBanner: "/images/event-details/ideastorm-banner.png",
  },
  // https://www.instagram.com/p/DhBVnm4qfGO/
  "mind-the-product": {
    cardImage: "/images/event-details/mind-the-product-card.jpeg",
  },
  "case-quest": {
    cardImage: "/images/event-details/case-quest-card.png",
    wideBanner: "/images/event-details/case-quest-banner.png",
  },
  "dataforge": {
    cardImage: "/images/event-details/dataforge-card.png",
    wideBanner: "/images/event-details/dataforge-banner.png",
  },
  // Temporary artwork until the Productathon poster is ready.
  "productathon": {
    cardImage: "/workshop-brain.webp",
  },
  "build-and-break": {
    cardImage: "/images/event-details/build-and-break-card.jpeg",
    wideBanner: "/images/event-details/build-and-break-banner.png",
  },
};
