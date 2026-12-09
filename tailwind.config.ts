// Tailwind config: font families (CSS variables from lib/fonts.ts) and shared keyframes. Colors use exact arbitrary values.
import type { Config } from "tailwindcss";

const sans = "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif";
const serif = "Georgia, Times New Roman, serif";
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Each family is ONE string so the var() fallback (used while a local font file is missing) stays intact.
      fontFamily: {
        satoshi: [`var(--font-satoshi, ${sans})`],
        rubik: [`var(--font-rubik, ${sans})`],
        cinzel: [`var(--font-cinzel, ${serif})`],
        "geist-mono": [`var(--font-geist-mono, ${mono})`],
        ciguatera: [`var(--font-ciguatera, var(--font-cinzel, ${serif}))`],
        gilroy: [`var(--font-gilroy, var(--font-satoshi, ${sans}))`],
        monument: [`var(--font-monument, var(--font-satoshi, ${sans}))`],
        "helvetica-compressed": [`var(--font-helvetica-compressed, "Helvetica Neue Condensed", "Arial Narrow", ${sans})`],
        kiona: [`var(--font-kiona, var(--font-public-sans, ${sans}))`],
        "product-sans": [`var(--font-product-sans, var(--font-public-sans, ${sans}))`],
        "public-sans": [`var(--font-public-sans, ${sans})`],
        olympus: [`var(--font-olympus, var(--font-cinzel, ${serif}))`],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "marquee-reverse": { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
        float: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(2px, -3px)" },
          "50%": { transform: "translate(-1px, -4px)" },
          "75%": { transform: "translate(-3px, -1px)" },
        },
        twinkle: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0.35" } },
        flicker: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "18%": { opacity: "0.25", transform: "scale(0.7)" },
          "30%": { opacity: "0.9", transform: "scale(1.1)" },
          "52%": { opacity: "0.45", transform: "scale(0.85)" },
          "70%": { opacity: "1", transform: "scale(1.15)" },
          "84%": { opacity: "0.3", transform: "scale(0.75)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 30s) linear infinite",
        "marquee-reverse": "marquee-reverse var(--marquee-duration, 30s) linear infinite",
        float: "float var(--float-duration, 12s) ease-in-out infinite",
        twinkle: "twinkle var(--twinkle-duration, 4s) ease-in-out infinite",
        flicker: "flicker var(--twinkle-duration, 4s) ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
