# PRD.md — OMIX Help Center v2

**Product:** OMIX Help Center (`https://help.omixsystems.store`)
**Owner:** OMIX Digital Solutions
**Status:** v2 rebuilt and live
**Last updated:** January 2027

---

## 1. Problem & opportunity

The previous Help Center had the right idea — a hand-drawn, approachable manual for
OMIX products — but was not usable in practice:

- **Broken rendering:** the homepage passed empty arrays to its sections, so most of
  the page was blank; `.reveal` animations left content invisible forever when the
  observer did not fire.
- **Late hydration:** the header was wrapped in `<Suspense>` and read search params
  during render, causing layout flicker and broken navigation.
- **Missing design tokens:** utility classes referenced undefined tokens
  (`bg-surface`, `text-text-muted`, `bg-canvas-warm`), producing unstyled grey UI.
- **Thin, unreliable content:** pages read from Postgres at request time and silently
  failed to empty states; some articles were placeholder or fictional; three products
  shared the same `/categories/getting-started` URL so only one product's topic could
  win.
- **Dead controls:** the article sidebar navigation was rendered without props; search
  and filters depended on a database round-trip.
- **No differentiated layouts:** every inner page repeated the same card grid.

**Opportunity:** turn the Help Center into a genuinely useful, fast, trustworthy manual
that customers can use on a phone at the counter, and that showcases the OMIX design
language.

---

## 2. Goals

1. **Answer real questions fast** for Aide, Bro and OMIX Websites customers — with
   accurate, step-by-step guides written from the actual product workflows.
2. **Never show an empty or broken page.** The site must render completely without a
   database, even during outages or local builds.
3. **Make every page feel crafted.** Same hand-drawn notebook DNA throughout, with a
   distinct composition per route.
4. **Be findable and fast.** Statically rendered pages, clean metadata, JSON-LD,
   sitemap, edge delivery.
5. **Offer a clear path to a human** when self-service fails (WhatsApp, email, form).

### Non-goals (for v2)

- No user accounts, login or personalized content.
- No full-text database search; the catalog is 15 guides and is searched in memory.
- No public admin/CMS UI — content is code-reviewed in Git.
- No public ticket tracker or SLA dashboard; support stays in WhatsApp/email/Formspree.
- No multilingual support (English only).

---

## 3. Audience & jobs

| Persona | Context | Jobs to be done |
| --- | --- | --- |
| **Shop owner / cashier (Aide)** | Busy counter, possibly weak internet, phone or shop PC | Start selling quickly, add products/stock, take M-Pesa, close a shift, understand pricing. |
| **Messaging user / community admin (Bro)** | Android or web, privacy-conscious | Install Bro, send media/voice notes, run groups/polls, make calls, understand privacy & encryption. |
| **Small business / creator (OMIX Websites)** | Wants a site live today | Build from a template, edit content/blog, connect a domain, publish and troubleshoot hosting. |
| **Stuck customer** | Tried a guide, hit an error | Reach a human quickly with the right context. |

Key moments where the Help Center must excel:
- “I just installed the app — what now?” → product hub → “Start here” guide.
- “Where is X button/feature?” → ⌘K search or topic index.
- “Something isn't working” → article troubleshooting → WhatsApp/contact with context.

---

## 4. Product scope (v2)

### 4.1 Information architecture

```
/                       Home — search, journeys, products, featured, directory, FAQs
/products               Product dossiers
/products/[slug]        Product manual hub (aide | bro | omix-websites)
/categories             Topic index grouped by product
/categories/[slug]      Topic page with ordered guides (15 unique slugs)
/categories/getting-started   Legacy disambiguation chooser (3 products)
/articles               Filterable/sortable guide library
/articles/[slug]        Guide reader with TOC, progress, feedback, related
/search                 Full-catalog search with product/topic filters
/contact                Support form + channels + response expectations
/contact/confirmation   Post-submit confirmation (noindex)
/privacy                Privacy policy
/terms                  Terms of service
404                     Branded not found with search + popular starts
```

### 4.2 Content inventory

- **3 products:** Aide, Bro, OMIX Websites — each with positioning, description,
  audience, platforms, 4 highlights, at-a-glance facts, app/download/marketing links,
  pricing-guide slug and starter guide slug.
- **15 categories** partitioned across the three products, each with icon, description
  and order.
- **15 guides** (Aide 5, Bro 6, OMIX Websites 4), 5–11 minute reads, covering:
  - Aide: getting started (all platforms), POS screen & payments, inventory/CSV,
    reports/shifts/business analytics, KES pricing & plans.
  - Bro: getting started, messaging/voice notes/media, groups & circles, voice/video
    calls & screen share, privacy & security, Discover music.
  - OMIX Websites: getting started & publishing, templates/design tokens/custom CSS,
    managing pages/blog/SEO, deployment/hosting/domains/performance.
- **8 FAQs**, **6 task journeys**, **6 support/popular links**, **6 social links**,
  legal pages, status/utility links.

### 4.3 Feature requirements

**Global**
- Sticky header with primary nav, active state, search trigger (⌘K/Ctrl+K) and mobile
  menu; utility bar with status and quick product links; footer with full sitemap and
  contact/social links.
- Command palette queries `/api/search/suggestions`, arrow/Enter/Esc keyboard support,
  recent-less simple list, shows article/product/category type.
- Every page has title/description/canonical/OpenGraph metadata from the content layer.

**Home** — *distinct editorial composition*
- Hero with value prop, inline search with suggestions and popular chips, live stats,
  layered product notebook art.
- Topic marquee, task-first bento journey grid (deep-links to guides), numbered
  product index, featured guide + ranked recommendations, tabbed topic directory
  (product tabs with inline article links), three-step promise band, recently-updated
  timeline, FAQ + contact split.
- FAQ accordion answers common questions with product-accurate facts.

**Products**
- `/products`: dark poster header + alternating dossier spreads per product with glyph,
  facts, highlights, platforms, topic pills, app/download links.
- `/products/[slug]`: tinted hero, sticky facts sidebar + topics + support card, “Start
  here” card, guides grouped by topic, other manuals, per-product metadata.

**Categories**
- `/categories`: product blocks with glyph header, dashed topic rows and guide counts.
- `/categories/[slug]`: product-tinted header, numbered guide timeline, sibling topics,
  other manuals, product card. Unknown slug → 404. Legacy `getting-started` → chooser.

**Guides**
- `/articles`: client-side filter by text, product chips, topic select; sort by recent,
  quickest, A–Z; count; reset; empty state.
- `/articles/[slug]`: render every block type; auto-generated TOC with scroll-spy
  (desktop rail + mobile disclosure); reading progress; headings get anchor ids;
  feedback (local vote + comment mailto + share/copy); prev/next within category;
  related guides; support strip; Article JSON-LD.

**Search**
- Server-rendered with GET form (works without JS); query, product and topic filters
  preserved in URLs; popular chips; result rows with product/category/meta; empty state
  with suggestions.

**Support**
- `/contact`: channels with response expectations, Formspree-backed form (name, email,
  product, issue type, subject, message; required validation; disabled/loading state),
  “what to include” checklist, support links, FAQ.
- Success redirect to `/contact/confirmation` with reference display support.
- `/api/support/submit` and `/api/health` kept for optional operations.

**Legal & errors**
- Privacy and Terms pages with clear, human copy; branded 404 with recovery links.

### 4.4 APIs

| Endpoint | Method | Behavior |
| --- | --- | --- |
| `/api/search?q=&product=&category=` | GET | Returns `{ results }` from in-memory catalog search (max 50), title-weighted scoring. |
| `/api/search/suggestions?q=` | GET | Returns up to 8 `{ suggestions }` across articles, products, categories when query ≥ 2 chars. |
| `/api/health` | GET | Optional DB `SELECT 1`; JSON status, latency, version; 503 when DB unavailable. |
| `/api/support/submit` | POST | Legacy optional ticket creation (needs `DATABASE_URL`); not called by the current UI. |

### 4.5 Non-functional requirements

- **Reliability:** all content routes statically rendered (SSG) — flipping `.next`
  build succeeds and serves without DB. Only `/api/health`, `/api/support/submit`,
  `/contact/confirmation` are dynamic.
- **Performance:** no large client bundles; interactive clients limited to header,
  search, filters, TOC/feedback, FAQ, Reveal, contact form; fonts self-hosted via
  `next/font`; SVG artwork inline; zero external image requests.
- **Accessibility:** semantic landmarks, skip link, keyboard operable controls, focus
  rings, labelled inputs, ARIA states, reduced-motion support, print styles.
- **SEO:** unique titles/descriptions, canonicals, OpenGraph/Twitter metadata,
  sitemap.xml from the catalog, robots rules, JSON-LD Article schema, legacy
  `/categories/getting-started` kept alive.
- **Maintainability:** typed content modules, query helpers, no duplicated facts,
  design tokens centralised in `globals.css`.
- **Security/privacy:** no tracking scripts; feedback stored locally only; contact
  form delivered via Formspree; removed debug DB route and rate-limiting middleware
  that blocked normal page views; secrets stay in Vercel env.

---

## 5. Success metrics (suggested next instrumentation)

Because v2 intentionally ships without tracking, establish baselines before adding
any analytics (privacy-friendly, cookie-less preferred):

- Search usage and zero-result queries (target: <10% zero-result).
- Guide completion proxy: scroll depth + “Was this guide helpful?” ratio.
- Support deflection: contact-form volume per 1,000 guide views.
- Top entry pages and outbound WhatsApp clicks.
- Real-device performance: LCP < 2s on 4G mobile, CLS < 0.1.

---

## 6. Delivery & deployment

- **Stack:** Next.js 16.5 (App Router, React 19, Turbopack), Tailwind CSS v4,
  TypeScript, Formspree client, optional Drizzle/Neon for legacy endpoints.
- **Hosting:** Vercel — account `olivertwist`, team `oliver4441s-projects`, project
  `omix-help`, region `iad1`, Node `26.x`; production domain
  `https://help.omixsystems.store`; Git not connected (CLI deploys from
  `/home/marvel/omix-help` with `/home/marvel/npm-global/bin/vercel --prod`).
- **Env vars:** `NEXT_PUBLIC_BASE_URL`, optional `DATABASE_URL`.
- **Verification:** `npx tsc --noEmit`, `npm run build`, route sweeps at 1440px and
  390px for overflow/console errors, interaction checks (⌘K, mobile menu, filters,
  TOC, FAQ), API checks, and live `/api/health` + page checks after deploy.

---

## 7. Roadmap (post-v2)

1. **Content depth:** add troubleshooting guides per product (printer setup, M-Pesa
   reconciliation, Bro notification issues, DNS propagation cases); add short
   “checklist” one-pagers.
2. **Media:** annotated screenshots/GIFs for key screens (with lazy loading and
   captions), short 30–60s clips for onboarding.
3. **Search upgrades:** result highlighting, “recently viewed” in palette
   (localStorage), related-guide suggestions from keywords.
4. **Guide tooling:** MDX or JSON authoring pipeline with validation for block schema,
   link checker and reading-time calculator in CI.
5. **Feedback loop:** aggregate “not helpful” votes via a privacy-friendly endpoint
   (instead of mailto only) and route low-rated guides into a review queue.
6. **Localisation:** Swahili summary/FAQ layer for Aide onboarding.
7. **Analytics:** privacy-friendly page/search metrics feeding quarterly content
   reviews.
8. **Legacy cleanup:** decommission `src/db/*`, `/api/support/submit` and
   `/api/health` DB check once ops confirms neither is needed; remove unused Radix
   primitives and Drizzle dependencies.
