// Central route map + Header/Footer navigation links for E-Summit'27.
export const ROUTES = {
  home: "/",
  events: "/#events",
  speakers: "/#speakers",
  workshops: "/#workshops",
  experiences: "/#experiences",
  startupExpo: "/startup-expo",
  internshipFair: "/internship-and-job-fair",
  generalChampionship: "/general-championship",
  sponsors: "/sponsors",
  passes: "/passes",
  terms: "/terms-and-conditions",
  signup: "/signup",
  login: "/login",
  dashboard: "/dashboard",
  testimonials: "/#testimonials",
  faqs: "/#faqs",
  event: (slug: string): string => `/events/${slug}`,
} as const;

export interface NavLink {
  label: string;
  href: string;
}

/** Header navigation — focused, uncluttered summit destinations. */
export const NAV_LINKS: NavLink[] = [
  { label: "Events", href: ROUTES.events },
  { label: "Speakers", href: ROUTES.speakers },
  { label: "Workshops", href: ROUTES.workshops },
  { label: "Sponsors", href: ROUTES.sponsors },
  { label: "Startup Expo", href: ROUTES.startupExpo },
];

/** Footer "EXPLORE" column. */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Events", href: ROUTES.events },
  { label: "Speakers", href: ROUTES.speakers },
  { label: "Workshops", href: ROUTES.workshops },
  { label: "Startup Expo", href: ROUTES.startupExpo },
  { label: "General Championship", href: ROUTES.generalChampionship },
  { label: "Sponsors", href: ROUTES.sponsors },
  { label: "Passes", href: ROUTES.passes },
  { label: "FAQs", href: ROUTES.faqs },
];

/** Whether a nav item is active for the current path. */
export function isNavActive(href: string, pathname: string, section: string): boolean {
  if (pathname === "/") return href === section;
  if (href === ROUTES.events) return pathname.startsWith("/events/");
  if (href.startsWith("/#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
