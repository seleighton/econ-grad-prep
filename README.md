# Shadow Price

An offline-first PWA for preparing for an economics MS/PhD: real analysis, optimization, and linear algebra, taught through guided derivations and proof scaffolds, with physics (Lagrangians, constrained mechanics) as the bridge.

**Stack:** React, TypeScript, Vite, Tailwind CSS, vite-plugin-pwa (Workbox), KaTeX, Dexie (IndexedDB), ts-fsrs.

## Develop

```sh
npm install
npm run dev      # local dev server
npm test         # content integrity, KaTeX parsing, math and scheduling tests
npm run build    # production build into dist/
```

Hosting: Cloudflare Workers static assets (`wrangler.jsonc`) via Workers Builds, served at https://shadowprice.app. The GitHub Actions workflow (`.github/workflows/test.yml`) type-checks, tests and builds every push.

## Install on Android

Open https://shadowprice.app in Chrome, then menu → **Add to Home screen** (or **Install app**). After the first load everything, including math fonts, works offline.

## Layout

```
src/content/schema.ts        Typed content schema: modules, sections, blocks, problems
src/content/module1/         Module 1, one file per section (pure data)
src/content/index.ts         Module registry; add new modules here
src/components/              MathText (KaTeX), ProblemPlayer, StepWorker, LagrangeGraph, Slider
src/screens/                 Learn, Review, Lab, Progress
src/lib/db.ts                Dexie database, FSRS scheduling, export/import, persistent storage
tests/                       Vitest suites
```

## Adding a module

1. Create `src/content/module2/` with one file per `Section` (see `schema.ts`).
2. Register it in `src/content/index.ts`.
3. Run `npm test`. It checks id uniqueness, that every step has a hint and every proof a correct strategy, and that every `$...$` expression renders in KaTeX.

Rich text supports paragraphs (blank lines), `- ` bullets, `**bold**`, `*italic*`, `$inline$` and `$$display$$` math. Write content with ``String.raw`...` `` so backslashes survive.

## Progress and review

Each step you grade (Got it / Needed hint / Missed) is stored in IndexedDB and scheduled with FSRS. Missed steps return within minutes; solid ones return days or weeks later. The Progress tab exports and imports a JSON backup, and the app requests persistent storage so Chrome does not evict it.

## Verify the content

Items carrying a **Check against** badge cite a standard text (Rudin, Simon & Blume, Mas-Colell–Whinston–Green, Varian, Sundaram). The math was written carefully and the closed forms are unit-tested, but theorem numbers and edition-specific references should be checked against your copies.
