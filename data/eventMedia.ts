// Event images — the ONE place to update when an event goes live.
//   cardImage → image on the event's card in the home page Events grid
//   banner    → banner at the top of the event's own page (/events/<slug>)
// Paths are relative to public/ (e.g. "/workshop-brain.webp" = public/workshop-brain.webp).

export const COMING_SOON_IMAGE = "/workshop-brain.webp";

export interface EventMedia {
  cardImage: string;
  banner: string;
}

export const EVENT_MEDIA: Record<string, EventMedia> = {
  ideastorm: { cardImage: COMING_SOON_IMAGE, banner: "/images/event-details/event-banner-brain.webp" },
  productathon: { cardImage: COMING_SOON_IMAGE, banner: COMING_SOON_IMAGE },
  "case-quest": { cardImage: COMING_SOON_IMAGE, banner: COMING_SOON_IMAGE },
  dataforge: { cardImage: COMING_SOON_IMAGE, banner: COMING_SOON_IMAGE },
  "mind-the-product": { cardImage: COMING_SOON_IMAGE, banner: COMING_SOON_IMAGE },
  "coming-soon": { cardImage: COMING_SOON_IMAGE, banner: COMING_SOON_IMAGE },
};

export function getEventMedia(slug: string): EventMedia {
  return EVENT_MEDIA[slug] ?? { cardImage: COMING_SOON_IMAGE, banner: COMING_SOON_IMAGE };
}
