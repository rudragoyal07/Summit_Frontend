import type { EventSlug } from "@/data/eventLinks";

// Use Unstop banners or E-Cell IIT Roorkee's portrait posters.
interface EventMedia {
  cardImage: string;
  wideBanner?: string;
  portrait?: {
    width: number;
    height: number;
    cardPosition: string;
    cardInset: string;
    edgeFade: string;
  };
}

export const EVENT_MEDIA: Record<EventSlug, EventMedia> = {
  "ideastorm": {
    cardImage: "/images/event-details/ideastorm-card.png",
    wideBanner: "/images/event-details/ideastorm-banner.png",
  },
  // https://www.instagram.com/p/DhBVnm4qfGO/
  "mind-the-product": {
    cardImage: "/images/event-details/mind-the-product-card.jpeg",
    portrait: { width: 1080, height: 1349, cardPosition: "center 24%", cardInset: "12.25%", edgeFade: "15%" },
  },
  "case-quest": {
    cardImage: "/images/event-details/case-quest-card.png",
    wideBanner: "/images/event-details/case-quest-banner.png",
  },
  "dataforge": {
    cardImage: "/images/event-details/dataforge-card.png",
    wideBanner: "/images/event-details/dataforge-banner.png",
  },
  "productathon": {
    cardImage: "/images/event-details/productathon-poster.jpeg",
    portrait: { width: 1170, height: 1461, cardPosition: "center top", cardInset: "16.7%", edgeFade: "8%" },
  },
  "build-and-break": {
    cardImage: "/images/event-details/build-and-break-card.jpeg",
    wideBanner: "/images/event-details/build-and-break-banner.png",
  },
};
