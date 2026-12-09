// Font loading: every font is self-hosted from public/fonts via next/font/local (no network needed at build time).
import localFont from "next/font/local";

// Google fonts (SIL Open Font License), latin subset, downloaded from Google Fonts.
export const rubik = localFont({ src: "../public/fonts/Rubik-Variable.woff2", weight: "400 500", variable: "--font-rubik", display: "swap" });
export const cinzel = localFont({ src: "../public/fonts/Cinzel-Variable.woff2", weight: "400 700", variable: "--font-cinzel", display: "swap" });
export const geistMono = localFont({ src: "../public/fonts/GeistMono-Variable.woff2", weight: "400 500", variable: "--font-geist-mono", display: "swap" });
export const publicSans = localFont({ src: "../public/fonts/PublicSans-Medium.woff2", weight: "500", variable: "--font-public-sans", display: "swap" });

/** Satoshi Variable (free, Fontshare) — headings, UI, buttons. */
export const satoshi = localFont({
  src: "../public/fonts/Satoshi-Variable.woff2",
  weight: "300 900",
  variable: "--font-satoshi",
  display: "swap",
});

/*
 * Licensed fonts: drop the files into public/fonts/ (exact names in public/fonts/README.md),
 * uncomment the matching block AND add it to `fontVariables` below. Until then Tailwind falls back gracefully.
 *
 * export const gilroy = localFont({ src: "../public/fonts/Gilroy-Black.woff2", weight: "900", variable: "--font-gilroy", display: "swap" });
 * export const ciguatera = localFont({ src: "../public/fonts/Ciguatera.woff2", weight: "400", variable: "--font-ciguatera", display: "swap" });
 * export const monument = localFont({ src: "../public/fonts/MonumentExtended-Ultrabold.woff2", weight: "800", variable: "--font-monument", display: "swap" });
 * export const helveticaCompressed = localFont({ src: "../public/fonts/Helvetica-Compressed.woff2", weight: "400", variable: "--font-helvetica-compressed", display: "swap" });
 * export const kiona = localFont({
 *   src: [
 *     { path: "../public/fonts/Kiona-Regular.woff2", weight: "400" },
 *     { path: "../public/fonts/Kiona-Bold.woff2", weight: "700" },
 *   ],
 *   variable: "--font-kiona",
 *   display: "swap",
 * });
 * export const productSans = localFont({ src: "../public/fonts/ProductSans-Regular.woff2", weight: "400", variable: "--font-product-sans", display: "swap" });
 * export const olympus = localFont({ src: "../public/fonts/Olympus-Regular.woff2", weight: "400", variable: "--font-olympus", display: "swap" });
 */

/** All font CSS-variable classes, applied on <html>. Append licensed fonts here once enabled. */
export const fontVariables: string = [
  satoshi.variable,
  rubik.variable,
  cinzel.variable,
  geistMono.variable,
  publicSans.variable,
  // gilroy.variable, ciguatera.variable, monument.variable, helveticaCompressed.variable,
  // kiona.variable, productSans.variable, olympus.variable,
].join(" ");
