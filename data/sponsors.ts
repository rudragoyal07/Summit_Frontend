// Sponsors page content: title sponsors, logo-tile tiers and the "become a sponsor" contact (Figma 373:317).

export interface TitleSponsor {
  name: string;
  description: string;
  /** Logo shown on the white logo area; omit to show the dashed placeholder. */
  logoSrc?: string;
  logoAlt?: string;
  /** Description text-box width at 1440px (Figma differs per block). */
  descriptionWidth: number;
}

export interface TierSponsor {
  name: string;
  /** Real logo; when omitted the tile shows the name as in the Figma placeholder. */
  logoSrc?: string;
}

export interface SponsorTier {
  id: string;
  label: string;
  sponsors: TierSponsor[];
}

export const TITLE_SPONSORS: TitleSponsor[] = [
  {
    name: "Title Sponsor One",
    description: "One line about the company and what they are bringing to E-Summit'27.",
    logoSrc: "/images/sponsors/logo-inmobi-glance.svg",
    logoAlt: "InMobi Advertising and Glance",
    descriptionWidth: 474,
  },
  {
    name: "Title Sponsor Two",
    description: "One line about the company and what they are bringing to E-Summit'27.",
    logoSrc: "/images/sponsors/logo-inmobi-glance.svg",
    logoAlt: "InMobi Advertising and Glance",
    descriptionWidth: 420,
  },
];

/** Figma placeholder tiles, numbered continuously across tiers ("Sponsor 01" … "Sponsor 24"). */
const placeholders = (from: number, count: number): TierSponsor[] =>
  Array.from({ length: count }, (_, i) => ({ name: `Sponsor ${String(from + i).padStart(2, "0")}` }));

export const SPONSOR_TIERS: SponsorTier[] = [
  { id: "associate", label: "[ ASSOCIATE SPONSORS ]", sponsors: placeholders(1, 6) },
  { id: "powered-by", label: "[ POWERED BY ]", sponsors: placeholders(7, 6) },
  { id: "partners", label: "[ PARTNERS ]", sponsors: placeholders(13, 12) },
];

export const BECOME_SPONSOR_HREF = "mailto:esummit@iitr.ac.in";
