// Unstop listing links — the ONE place to set each event's Unstop URL.
// Used by "View listing on Unstop" and "View official rulebook" on the event's page (/events/<slug>).
// Leave a link as "" until it is ready: the buttons stay visible but do not go anywhere.

export const EVENT_UNSTOP_LINKS: Record<string, string> = {
  ideastorm: "https://unstop.com/competitions/ideastorm-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1832323",
  productathon: "https://unstop.com/competitions/productathon-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1832311",
  "case-quest": "https://unstop.com/competitions/case-quest-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1832277",
  dataforge: "https://unstop.com/hackathons/dataforge-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1832285",
  "mind-the-product": "",
  "coming-soon": "",
};

export function getEventUnstopUrl(slug: string): string {
  return EVENT_UNSTOP_LINKS[slug]?.trim() ?? "";
}
