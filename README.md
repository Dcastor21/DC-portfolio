# dcastor.dev

Source for [my portfolio](https://www.dcastor.dev) and [résumé](https://resume.dcastor.dev). I'm Darnel Castor, an AI Engineer in Atlanta.

Content lives in a CMS, so one edit updates the portfolio, the web résumé, and the PDF and Word downloads together.

## How it works

```mermaid
flowchart LR
  S[(Sanity CMS)] --> C[lib/content.ts]
  C --> P["/ portfolio"]
  C --> R["/resume page"]
  C --> D["/api/resume.docx"]
  R --> F["/api/resume.pdf"]
```

- **Pages are static and refresh themselves.** `getStaticProps` reads Sanity directly and revalidates every 10 seconds, so edits go live without a redeploy.
- **The PDF is the web page.** `/api/resume.pdf` opens `/resume` in headless Chromium and prints it, so there is only one layout to maintain. The cost is a large serverless function and a slower first download.
- **The Word file is built separately** with `docx`, so it stays an editable document instead of a converted PDF. It shares its date and skill formatting with the web page through `lib/resume-format.ts`.
- **`resume.dcastor.dev` is the same app.** `middleware.ts` rewrites that host's home page to `/resume`.
- **Icons are split at build time.** `scripts/split-devicons.mjs` turns a 3.5 MB icon sprite into single files, so visitors only download the icons they see.

## Stack

Next.js 15 (Pages Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Sanity, Puppeteer, Vitest. Hosted on Vercel.

## Run it locally

Needs Node 22.17 or newer.

```bash
npm ci
npm run dev
```

It reads my public Sanity dataset, so no keys are needed. Optional settings are listed in [`.env.example`](.env.example).

| Command | What it does |
| --- | --- |
| `npm test` | Unit tests, run in US Eastern time to catch date bugs |
| `npm run lint` / `npm run typecheck` | Static checks |
| `npm run build` | Production build |
| `cd sanity && npm ci && npm run dev` | The content editor |

## Adding a project

Projects are edited in Sanity. Set **Status** to "In progress" to show one on the portfolio with a tag while keeping it off the résumé. `npm run seed:projects` in `sanity/` creates drafts for projects 2 to 4. Run it once: after a draft is published, running it again creates a new placeholder draft on top. Drafts aren't public, and Sanity won't publish them until the TODO text is replaced.

## Layout

```
pages/        Routes, including the resume page and its download APIs
components/   Portfolio sections
lib/          Content queries, formatting, images, contact form (and tests)
config/       Name, contact details, metadata, section toggles
sanity/       CMS schemas and studio
```

## Credits

Adapted from a portfolio by [Mitchell Sparrow](https://github.com/MitchellSparrow), which was inspired by a Sonny Sangha tutorial. Icons are from [devicons.io](https://devicons.io).
