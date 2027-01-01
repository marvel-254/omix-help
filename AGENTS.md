# AGENTS.md — OMIX Help Center

Guidance for engineers and coding agents working in this repository.

## The short version

OMIX Help (`https://help.omixsystems.store`) is the public field manual for the OMIX
product family:

- **Aide** — offline-first point-of-sale & shop manager (KES pricing)
- **Bro** — privacy-first messaging & calls
- **OMIX Websites** — visual website builder, CMS and edge hosting

The site is a **Next.js 16 App Router** application with **content-as-code**
(`src/content/*`) and a hand-drawn "field notebook" design system
(`src/app/globals.css`). All content is typed, statically rendered, and searchable
without a database.

## Commands

```bash
npm run dev            # local dev server (http://localhost:3000)
npm run build          # production build (must pass before deploying)
npm run start          # serve the production build
npx tsc --noEmit       # type-check
npm run lint           # eslint
```

No content build step is needed — articles, categories, products and site settings are
TypeScript modules imported directly by server components.

## Repository map

```
src/
  app/
    layout.tsx                 Fonts (Patrick Hand, Kalam, JetBrains Mono), metadata, chrome
    globals.css                Entire design system (tokens, components, prose, motion, print)
    page.tsx                   Homepage composition (distinct sections, see below)
    products/                  /products dossier index + /products/[slug] manual hub
    categories/                /categories topic index + /categories/[slug] topic page
    articles/                  /articles filterable library + /articles/[slug] reader
    search/                    Server-rendered search with GET form and URL filters
    contact/                   Contact page, Formspree client, /contact/confirmation
    privacy/  terms/            Legal pages
    not-found.tsx              Branded 404
    api/
      search/route.ts          GET /api/search?q=&product=&category= (pure catalog)
      search/suggestions/route.ts  GET /api/search/suggestions?q= (⌘K palette)
      health/route.ts          GET /api/health (optional DB check)
      support/submit/route.ts  Optional DB-backed support ticket endpoint (unused by UI)
    sitemap.ts  robots.ts      Generated from content catalog and SITE.url
  content/
    types.ts                   Product, Category, Article + block schema + FaqItem etc.
    site.ts                    SITE constants, nav, support channels, socials, journeys, FAQs
    products.ts                PRODUCTS (3) — positioning, features, facts, links
    categories.ts              CATEGORIES (15) — globally unique slugs, product-scoped order
    articles/
      aide.ts (5) bro.ts (6) websites.ts (4)
      index.ts                 ARTICLES combined list
    index.ts                   Query helpers (getAllArticleItems, getProductWithCounts, …)
    search.ts                  searchArticles(), getSuggestions()
  components/
    brand/                     Logo, product glyphs, doodles, icon name map
    layout/                    UtilityBar, SiteHeader (mobile nav + ⌘K), SiteFooter
    home/                      Homepage sections (one per file; composed only by app/page.tsx)
    content/                   ArticleRenderer, ArticleBrowser, Toc, Feedback, FaqAccordion, …
    search/                    HeaderSearchButton, HeroSearch
    ui/                        Reveal, buttons, retained Radix/toast primitives
  lib/                         cn(), formatDate(), legacy DB/ticket helpers
  db/                          Legacy Drizzle schema + seed (not used for rendering)
```

Legacy DB helpers and `src/db/*` are retained only for `/api/health` and
`/api/support/submit`. **Do not reintroduce DB reads into page rendering.**

## Content rules

1. **All editorial content lives in `src/content/` as typed data.** Never fetch
   articles, categories or products from Postgres at request/render time.
2. **Article structure:** `Article` has `slug`, `title`, `summary`, `productSlug`,
   `categorySlug`, `readingTime`, `publishedAt`, `updatedAt`, `order`, optional
   `featured`/`keywords`, and a `body` array of typed `Block`s:
   `p`, `h2`, `h3`, `ul`, `ol`, `steps`, `checklist`, `callout`, `code`, `table`,
   `quote`, `hr`. Inline markdown supported in text fields: `**bold**`, `*italic*`,
   `` `code` ``, `[label](href)`.
3. **Slugs:** category slugs are globally unique (`/categories/[slug]`). The three
   product-specific "Getting Started" categories are namespaced
   (`aide-getting-started`, `bro-getting-started`, `websites-getting-started`) and
   keep `legacySlug: 'getting-started'`. `/categories/getting-started` renders a
   disambiguation chooser.
4. **Accuracy first:** guides must match the real products. Aide pricing is KES
   (Free / Growth KSh 1,500/mo / Business KSh 4,500/mo); Bro is privacy-first with no
   algorithmic feed; OMIX Websites starts at $12/mo after a 14-day trial. When you
   change product facts, update `products.ts`, `site.ts` FAQs, and the relevant
   article(s) together.
5. **Adding a guide:**
   - Append the article to the right `src/content/articles/*.ts` file.
   - Set `order` within the category (lower first), `updatedAt` (today), a specific
     `summary`, realistic `keywords`, and a `body` with at least 2 `h2` sections.
   - Keep `readingTime` honest (≈200 words/minute).
   - Run `npx tsc --noEmit && npm run build`.
6. **Adding a category:** add it to `categories.ts` with a unique slug, product,
   icon name (must exist in `src/components/brand/icon.tsx`), order and
   description. The topic index, product hubs, footer/header discovery and sitemap
   pick it up automatically.
7. **Counts are derived** from the content catalog (`getHomeStats`,
   `getProductWithCounts`, `getArticleItemsByProduct`) — don't hardcode counts in new
   components.

## Front-end conventions

- **Distinct layouts:** every route has its own composition. If you add a section or
  page, do not duplicate an existing page's layout block. Reuse primitives
  (`card`, `btn-base`, `eyebrow`, `tag`, `Reveal`), not whole page skeletons.
- **Design system:** read `DESIGN.md` and use tokens/classes from
  `src/app/globals.css` (`bg-paper`, `bg-cream`, `text-ink`, `text-ink-soft`,
  `bg-postit`, `bg-red-soft`, `bg-blue-soft`, `bg-amber-soft`, `bg-leaf-soft`,
  `border-ink`, `shadow-hard*`, `card`, `card-interactive`, `btn-base` + `btn-*-hand`,
  `tag-*`, `marker*`, `eyebrow*`, `squiggle`). Avoid arbitrary hex colors and
  generic Tailwind defaults that break the palette.
- **CSS layering:** custom component classes live in `@layer components` so Tailwind
  utilities can still override them (e.g. `hidden sm:inline-flex` on a `.btn-base`).
  Never add unlayered display rules to component classes.
- **Client boundaries:** keep `'use client'` at interactive leaves only (header,
  search, TOC, feedback, filters, FAQ, contact form, Reveal). Pages and content
  components are server components.
- **Reveal safety:** `Reveal` always falls back to visible (IntersectionObserver
  unsupported/reduced motion + 2.5s timeout). Don't build custom opacity-0-only
  animation wrappers.
- **Accessibility:** semantic landmarks, skip link, labelled form controls,
  `aria-current`/`aria-expanded`, keyboard support in the ⌘K palette and mobile menu,
  visible focus rings, reduced-motion handling, WCAG AA contrast for body copy.
- **Metadata:** each route exports `metadata`/`generateMetadata` with title,
  description, canonical and OpenGraph. Article pages also emit `Article` JSON-LD.
- **Images/art:** product artwork is inline SVG (`src/components/brand/art.tsx`).
  Keep visuals crisp, hand-drawn and lightweight; no external image dependencies.

## Search & APIs

- `src/content/search.ts` is dependency-free. Title hits outrank keywords, then
  summary, then category/product; all query tokens must match.
- `/api/search` returns `{ results: ArticleSearchResult[] }`.
- `/api/search/suggestions` returns `{ suggestions: [{ id, title, type, slug, href, subtitle }] }`.
- Do **not** mark these dynamic route handlers `force-static`; they must read query
  strings per request (they are still cheap, in-memory catalog queries).
- The contact form posts directly to Formspree (`SITE.formspreeId`) and redirects to
  `/contact/confirmation`. `/api/support/submit` is legacy/optional and needs
  `DATABASE_URL`.

## Verification checklist

Before considering a change done:

```bash
npx tsc --noEmit
npm run build
```

Then run the production build locally (`npm run start`) and spot-check:

- `/`, `/products`, `/products/aide`, `/categories`, `/categories/point-of-sale`,
  `/categories/getting-started`, `/articles`, an article page, `/search?q=mpesa`,
  `/contact`, `/privacy`, `/terms`, and a missing URL (branded 404).
- Mobile width (390px): no horizontal overflow; mobile menu and TOC disclosure work.
- ⌘K/Ctrl+K palette returns suggestions and navigates.
- Article TOC scrolls to headings; filters on `/articles` and `/search` work.
- No console/page errors; `.reveal` content becomes visible after scrolling.
- `curl /api/search?q=mpesa` returns the Aide POS/pricing guides.

## Deployment

**Target:** Vercel, account **`olivertwist`**, team **`oliver4441s-projects`**
(`team_osZxoIzDBMePUxtd5biFGhyo`), project **`omix-help`**
(`prj_dPoCzlnLip3YBsEcSZPyDKma5rXf`), region `iad1`, Node `26.x`, framework Next.js.
Production domain: **`https://help.omixsystems.store`** (CNAME to Vercel DNS).
Git is **not** connected to the Vercel project — deploys are CLI uploads from
`/home/marvel/omix-help`.

Production environment variables:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_BASE_URL` | Canonical site URL, `https://help.omixsystems.store` |
| `DATABASE_URL` | Optional Neon Postgres URL for `/api/health` and `/api/support/submit` |

Note: `vercel env pull` writes `DATABASE_URL="[SENSITIVE]"` because the value is a
secret — local DB calls will fail, which is fine because rendering is content-as-code.

### Deploy flow

```bash
# 1. Confirm the linked project and logged-in account
cd /home/marvel/omix-help
/home/marvel/npm-global/bin/vercel whoami          # -> olivertwist
/home/marvel/npm-global/bin/vercel project ls      # -> omix-help

# 2. Verify the build locally
npx tsc --noEmit && npm run build

# 3. Uniform production deploy (CLI uploads working tree)
/home/marvel/npm-global/bin/vercel --prod

# 4. Verify the live deployment
curl -s https://help.omixsystems.store/api/health
curl -s "https://help.omixsystems.store/api/search?q=mpesa" | head -c 300
# spot-check https://help.omixsystems.store/ and a guide page in a browser
```

- `.vercel/` holds the project link; keep it (gitignored).
- Do not deploy from a different directory or with a different account.
- After deploy, if an old deep link is reported broken, add a redirect in
  `next.config.ts` (and keep `/categories/getting-started` as the product chooser).
- Roll back from the Vercel dashboard (Deployments → previous → Promote to
  Production) or redeploy a previous commit.

## Guardrails

- Never commit secrets; `.env.local` is gitignored.
- Don't delete `src/db/*` or the Drizzle config without confirming DB ops are no
  longer needed (`/api/health` depends on it).
- Don't add a new dependency for something the platform or existing primitives can
  do; the site is intentionally lean.
- Preserve the design DNA: paper background, ink outlines, red accent, wobbly
  radii, hard offset shadows, handwritten display + body fonts.
- Keep the content truthful to the real products; no lorem ipsum or invented
  features/pricing.
