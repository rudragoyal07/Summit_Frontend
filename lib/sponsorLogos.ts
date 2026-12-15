// Sponsor logo file convention: drop PNGs into public/images/sponsors/ named logo-<section>-<NN>.png
// (e.g. logo-powered-by-01.png). A slot shows its logo when the file exists, otherwise the sponsor name.
export const SPONSOR_LOGO_DIR = "/images/sponsors";

export type SponsorLogoSection = "title" | "powered-by" | "associate" | "ecosystem" | "home";

export function sponsorLogo(section: SponsorLogoSection, slot: number): string {
  return `${SPONSOR_LOGO_DIR}/logo-${section}-${String(slot).padStart(2, "0")}.png`;
}
