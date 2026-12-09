# E-Summit'27 — Frontend

Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v3 · framer-motion. Built from the Figma file "E-Summit'27 Website" (page "Website").

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```
> All fonts are self-hosted in `public/fonts` — the build needs no network. Licensed fonts: see `public/fonts/README.md`.

## Routes
`/` · `/events/[slug]` · `/sponsors` · `/workshops` · `/passes` · `/startup-expo` · `/signup` (3 steps in one route)

## Folder map
```
app/                 route files — each is <PageShell><XContent/></PageShell>
components/layout/   Header, Footer, BackgroundSparkles, PageShell, MobileMenu (shared)
components/ui/       Button, CtaButton, Input, Select, SectionLabel, Marquee (shared)
components/<page>/   one folder per page (home, sponsors, event-details, workshops, passes, startup-expo, signup)
data/                typed content (camelCase.ts) — edit copy here
lib/                 cn, routes, fonts, signupValidation
public/images|icons/<page>/   assets downloaded from Figma (kebab-case names)
public/fonts/        local fonts — see public/fonts/README.md
```

## Rules
- Tailwind only (no CSS files except `app/globals.css` with the 3 `@tailwind` lines). Exact Figma values via arbitrary classes.
- Components `PascalCase.tsx` (one default export per file), assets `kebab-case`, data/lib `camelCase.ts`.
- Only `PageShell` renders Header/Footer/Sparkles. Animations: `Marquee` for continuous scroll, framer-motion for the rest; respect reduced motion.
- At ≥1440px pages match Figma; below that layouts reflow (sm/md/lg/xl). Content max width 1440, backgrounds full-bleed.

## Add a page
1. `components/<page>/<Page>Content.tsx` (default export) + `data/<page>.ts`.
2. `app/<route>/page.tsx` → `<PageShell sparklesPage="…"><div className="pt-[76px] xl:pt-[104px]"><PageContent/></div></PageShell>`.
3. If it has its own sparkle layout, add it to `data/sparkles.ts` and the `SparklesPage` union.
