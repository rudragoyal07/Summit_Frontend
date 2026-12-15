// Home sponsor strip (Figma 410:2178, "Sponsor / Logo cell" ×7). Logos: public/images/sponsors/logo-home-01.png … logo-home-07.png.
import { sponsorLogo } from "@/lib/sponsorLogos";

export interface HomeSponsor {
  name: string;
  logoSrc: string;
}

export const HOME_SPONSORS: HomeSponsor[] = [
  "Sponsor 01",
  "Sponsor 02",
  "Sponsor 03",
  "Sponsor 04",
  "Sponsor 05",
  "Sponsor 06",
  "Sponsor 07",
].map((name, i) => ({ name, logoSrc: sponsorLogo("home", i + 1) }));
