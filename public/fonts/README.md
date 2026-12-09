# Fonts

| Tailwind class | Font | Source | Status |
|---|---|---|---|
| `font-satoshi` | Satoshi Variable | Fontshare (free) | ✅ `Satoshi-Variable.woff2` included |
| `font-rubik`, `font-cinzel`, `font-geist-mono`, `font-public-sans` | Google Fonts (OFL) | self-hosted woff2 (latin) | ✅ `Rubik-Variable`, `Cinzel-Variable`, `GeistMono-Variable`, `PublicSans-Medium` included |
| `font-gilroy` | Gilroy Black | licensed | ❌ add `Gilroy-Black.woff2` |
| `font-ciguatera` | Ciguatera | licensed | ❌ add `Ciguatera.woff2` |
| `font-monument` | Monument Extended Ultrabold | licensed | ❌ add `MonumentExtended-Ultrabold.woff2` |
| `font-helvetica-compressed` | Helvetica Compressed | licensed | ❌ add `Helvetica-Compressed.woff2` |
| `font-kiona` | Kiona Regular + Bold | licensed | ❌ add `Kiona-Regular.woff2`, `Kiona-Bold.woff2` |
| `font-product-sans` | Product Sans Regular | licensed | ❌ add `ProductSans-Regular.woff2` |
| `font-olympus` | Olympus Regular | licensed | ❌ add `Olympus-Regular.woff2` |

## Enabling a licensed font
1. Put the file(s) in this folder with the exact name above (`.woff2` preferred; if you only have `.ttf`/`.otf`, change the extension in the `src` path).
2. In `lib/fonts.ts` uncomment its `export const … = localFont(…)` line.
3. Add `<name>.variable` to the `fontVariables` array in the same file.

Until a file is present the class falls back (Gilroy/Monument → Satoshi, Ciguatera/Olympus → Cinzel, Kiona/Product Sans → Public Sans, Helvetica Compressed → Arial Narrow), so the build never breaks.

Note: the header/footer logo wordmarks (Gilroy / Olympus text) are exported from Figma as outlined SVGs, so they already look exact without these fonts.
