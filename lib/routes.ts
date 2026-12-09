// Central route map + the Header/Footer navigation links.
export const ROUTES = {
  home: "/",
  events: "/#events",
  speakers: "/#speakers",
  testimonials: "/#testimonials",
  faqs: "/#faqs",
  sponsors: "/sponsors",
  workshops: "/workshops",
  passes: "/passes",
  startupExpo: "/startup-expo",
  signup: "/signup",
  login: "/signup",
  event: (slug: string): string => `/events/${slug}`,
} as const;

export interface NavLink {
  label: string;
  href: string;
}

/** Header navigation (Figma "Nav links" 410:2170). */
export const NAV_LINKS: NavLink[] = [
  { label: "Events", href: ROUTES.events },
  { label: "Speakers", href: ROUTES.speakers },
  { label: "Workshops", href: ROUTES.workshops },
  { label: "Sponsors", href: ROUTES.sponsors },
  { label: "Startup Expo", href: ROUTES.startupExpo },
];

/** Footer "EXPLORE" column (Figma 410:2401). */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Events", href: ROUTES.events },
  { label: "Speakers", href: ROUTES.speakers },
  { label: "Sponsors", href: ROUTES.sponsors },
  { label: "Testimonials", href: ROUTES.testimonials },
  { label: "FAQs", href: ROUTES.faqs },
];

/** Whether a nav item is the "selected" one for the current path (Figma: Events pill bg white/10 on the home page). */
export function isNavActive(href: string, pathname: string): boolean {
  if (href === ROUTES.events) return pathname === "/" || pathname.startsWith("/events");
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}
