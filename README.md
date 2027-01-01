# OMIX Help Center

The official field manual for the OMIX product family — **Aide** (offline-first POS),
**Bro** (privacy-first messaging) and **OMIX Websites** (website builder).

Live at [help.omixsystems.store](https://help.omixsystems.store).

Built with Next.js 16 (App Router), Tailwind CSS v4 and TypeScript. All editorial
content lives in `src/content/*` as typed data (content-as-code), so every page is
statically rendered and the site works without a database.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npx tsc --noEmit  # type-check
npm run build     # production build
npm run start     # serve the production build
```

## Documentation

- [`AGENTS.md`](./AGENTS.md) — repository map, content workflow, conventions,
  verification checklist and the production deploy flow (Vercel account/project).
- [`DESIGN.md`](./DESIGN.md) — the hand-drawn "field notebook" design system and each
  page's layout composition.
- [`PRD.md`](./PRD.md) — product requirements, scope, content inventory, non-functional
  requirements and roadmap.

## Editing content

- Add/edit guides in `src/content/articles/aide.ts`, `bro.ts`, `websites.ts`.
- Topics live in `src/content/categories.ts`; products in `src/content/products.ts`;
  site copy, FAQs and links in `src/content/site.ts`.
- Article bodies use a typed block schema rendered by
  `src/components/content/article-renderer.tsx`.

## Deploy

Production is deployed with the Vercel CLI from this directory (Git is not linked):

```bash
/home/marvel/npm-global/bin/vercel --prod
```

See [`AGENTS.md`](./AGENTS.md#deployment) for account, project, environment variables
and verification steps.
