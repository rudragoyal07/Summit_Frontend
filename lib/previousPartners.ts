// Server-only: finds numbered sponsor logos in public/images/sponsors, ordered by number.
//   Previous Partners (Sponsors page): PP_<n>.<ext>         e.g. PP_1.png
//   Home scrolling strip:              Home_Spons_<n>.<ext> e.g. Home_Spons_1.png
import fs from "node:fs";
import path from "node:path";

const DIR = "images/sponsors";

function findNumberedLogos(prefix: string): string[] {
  const pattern = new RegExp(`^${prefix}(\\d+)\\.(png|jpe?g|webp|svg)$`, "i");
  let files: string[] = [];
  try {
    files = fs.readdirSync(path.join(process.cwd(), "public", DIR));
  } catch {
    return [];
  }
  return files
    .map((file) => ({ file, match: pattern.exec(file) }))
    .filter((f): f is { file: string; match: RegExpExecArray } => f.match !== null)
    .sort((a, b) => Number(a.match[1]) - Number(b.match[1]))
    .map((f) => `/${DIR}/${f.file}`);
}

export function getPreviousPartnerLogos(): string[] {
  return findNumberedLogos("PP_");
}

export function getHomeSponsorLogos(): string[] {
  return findNumberedLogos("Home_Spons_");
}
