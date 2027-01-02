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
- **Visitors don't download the CMS client.** `config/sanity.ts` holds the project details on their own, so pages can build image URLs without it. That cut the homepage's JavaScript from 132 KB to 97 KB.
- **Logos are split at build time.** `scripts/split-devicons.mjs` turns one 3.5 MB sprite into a file per logo, so any name can be picked in Sanity but visitors only download the ones shown.
- **The headline animation is plain data.** `lib/typing.ts` lists every frame, so it can be tested without a browser. It plays once, can be paused, stays still for visitors who prefer reduced motion, and reserves its space so nothing below it moves.

## Stack

Next.js 15 (Pages Router), React 18, TypeScript, Tailwind CSS, Sanity, Puppeteer, Vitest. Hosted on Vercel.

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

## Editing content

Everything about me and my work is edited in Sanity. Homepage wording left empty there falls back to `config/site.ts`.

The lowest **Display order** leads the homepage. Each project shows its strongest evidence: a recorded answer replay (lead project and case study only), then a video, then an image. Sections appear only once they have content:

| To show | Fill in |
| --- | --- |
| A case study page and its link | A slug and at least one section |
| The answer replay | A question and at least two finished steps |
| Measured results | At least one result |
| The "View the code" button | A link to source code |

Set **Status** to "In progress" to tag a project and keep it off the résumé. `npm run seed:projects` in `sanity/` creates drafts for projects 2 to 4. Run it once: after a draft is published, running it again creates a new placeholder draft on top. Drafts aren't public, and Sanity won't publish them until the TODO text is replaced.

After changing anything in `sanity/schemas/`, run `npx sanity deploy` in `sanity/` to update the editor.

## Layout

```
pages/        Homepage, case studies, resume page and its download APIs
components/   Page sections
lib/          Content queries, formatting, images, headline animation (and tests)
config/       Name, contact details, metadata, default wording
sanity/       CMS schemas and studio
```

## Credits

Adapted from a portfolio by [Mitchell Sparrow](https://github.com/MitchellSparrow), which was inspired by a Sonny Sangha tutorial. Logos are from [devicons.io](https://devicons.io). Fonts are Bricolage Grotesque and Instrument Sans.
