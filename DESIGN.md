# DESIGN.md — OMIX Help Design System

**Concept: the field notebook.** OMIX Help looks like a well-used operator's notebook:
warm paper, confident ink outlines, red marker accent, highlighter swipes, tape, doodles,
wobbly hand-cut cards and hard offset shadows. It is playful on the surface but strictly
organised underneath — every page is a different spread in the same notebook.

The system is implemented once in `src/app/globals.css` (Tailwind v4 `@theme` tokens +
`@layer base` + `@layer components` + utilities). Components use these classes and tokens
directly; there is no separate component library.

---

## 1. Foundations

### 1.1 Color

Tokens are exposed as Tailwind colours (`bg-paper`, `text-ink`, `border-ink`, etc.).

| Token | Hex | Role |
| --- | --- | --- |
| `paper` / `background` | `#fdfbf7` | Page canvas (warm paper) |
| `paper-deep` | `#f5eedd` | Alternate canvas / inset bands |
| `cream` | `#faf4e6` | Section bands, hover washes, nested panels |
| `card` | `#ffffff` | Cards, forms, inputs |
| `ink` | `#2d2d2d` | Text, outlines, dark bands |
| `ink-soft` | `#6f685c` | Secondary copy |
| `ink-faint` | `#9a9284` | Tertiary labels, placeholders |
| `line` | `#e4ddcd` | Quiet dividers |
| `accent` / `red` | `#ff4d4d` | Primary action, active nav, marker highlights |
| `red-deep` | `#d8342f` | Accent hover |
| `red-soft` | `#ffe4e0` | Aide tint / error surfaces |
| `blue` | `#2d5da1` | Links, Bro tint, secondary actions |
| `blue-deep` | `#214a82` | Link hover / emphasis |
| `blue-soft` | `#e3ecf8` | Info callouts, light panels |
| `sun` | `#ffd23f` | Highlighter on dark bands, badges |
| `highlighter` | `#ffe66d` | Marker text swipe |
| `postit` | `#fff6bf` | Sticky notes, neutral highlight |
| `amber` / `amber-soft` | `#dd9a1c` / `#f8e9c8` | OMIX Websites tint, warnings |
| `leaf` / `leaf-soft` | `#3c8a58` / `#dff1e5` | Success, WhatsApp, tips |
| `grape` / `grape-soft` | `#7a52c7` / `#ece4fb` | Journey accents |

**Product accent mapping:** Aide = red (`red-soft` panels, `tag-red`), Bro = blue
(`blue-soft`, `tag-blue`), OMIX Websites = amber (`amber-soft`). Consistent everywhere
(product cards, product hubs, category headers, product tags).

Rules:
- Backgrounds are warm paper/cream; cards are white with a 2.5–3px ink border.
- Use ink for typography. Never pure black/grey Tailwind defaults.
- One accent per section; red is for the primary action and active state.
- Dark "ink bands" (`bg-ink text-paper`, `.ink-band`) are used for the homepage promise
  section, products hero, and support panels — never for long reading content.

### 1.2 Typography

Fonts load via `next/font/google` in `src/app/layout.tsx`:

| Token | Font | Use |
| --- | --- | --- |
| `--font-sans` / `font-sans` | **Patrick Hand** (`--f-hand`) | Body copy, UI labels, buttons, inputs |
| `--font-serif` / `font-serif` | **Kalam** (`--f-display`) | Headings, card titles, big display numbers, logo |
| `--font-mono` | **JetBrains Mono** (`--f-mono`) | Code blocks, keyboard hints, filenames |

- Body size is generous (1.05–1.15rem) with relaxed line-height (1.7–1.82) for the
  handwriting style.
- Display headings use tight tracking (`-0.02em` to `-0.035em`) and line-height `1.0–1.08`.
- A `.squiggle` / `.marker` underline replaces generic emphasis. `.marker` paints a
  highlighter swipe behind text; `.marker-blue` switches to blue.
- `text-balance` / `text-pretty` are available for headings and paragraphs.

### 1.3 Shape, border & elevation

- **Borders:** standard ink outline is 2.5–3px; interior dotted/dashed dividers use
  2px `border-dashed border-ink/15–25`.
- **Radius:** hand-cut, uneven — `rounded-[22px]`/`rounded-[26px]`/`rounded-[30px]` on
  cards, `rounded-2xl` on controls, pills on chips/tags. Legacy `.wobbly*` classes
  remain available.
- **Shadows:** hard, no blur, offset down-right. Scale: `shadow-hard-sm` (2px),
  `shadow-hard` (4px), `shadow-hard-md` (6px), `shadow-hard-lg` (9px). Cards normally
  use `shadow-hard` or `shadow-hard-sm`.
- **Interaction:** `card-interactive` lifts the card by 2px and swaps to
  `shadow-hard`; buttons press *into* their shadow (`translate(2px,2px)` hover,
  `translate(4px,4px)` active with shadow removed).
- **Tags/badges:** `.tag` — pill, 2px border, small bold uppercase; semantic variants
  `tag-red`, `tag-blue`, `tag-green`/`tag-yellow` (post-it), `tag-ink`, `tag-soft`.
- **Sections:** `.section` = 4.5–6.5rem vertical rhythm; `.section-spacing` for page
  bodies; `.container-x` max-width 1200px with responsive gutters.

### 1.4 Texture & decoration

- Subtle dot-grid paper background on `body`; `.ruled` adds notebook lines on bands.
- `.ink-band` is a dark ink section with light text and optional blurred colour orbs.
- Decorative doodles live in `src/components/brand/art.tsx`: `Squiggle`, `CurvedArrow`,
  `SparkDoodle`, `Tape`, plus the three hand-drawn `ProductGlyph` SVGs (`pos`, `chat`,
  `web`). Use them sparingly as directional/annotative marks, never as noise.
- `.tape` creates a translucent strip of masking tape at the top of a card.
- Inline SVG icons come from Lucide via the name map in
  `src/components/brand/icon.tsx` (`<Icon name="rocket" />`); product/content code
  should use that map when drawing from data.
- Emoji appear only as tiny annotations inside product mockup callouts (e.g.
  “Works offline 📶”); not in headings or body copy.

### 1.5 Motion

- `Reveal` (`src/components/ui/reveal.tsx`) fades/slides blocks in on first intersection
  (70ms stagger via `index`); it always falls back to visible (reduced motion, missing
  IntersectionObserver, or 2.5s timeout).
- Ambient: `animate-floaty` (sticky-note bobbing via `--float-rot`), `animate-wiggle`
  (doodles), `animate-marquee` (topic ticker, pauses on hover), `animate-slide-down`
  (menus/panels), `animate-pop-in`.
- Progress: `ReadingProgress` renders a fixed 5px red-to-sun gradient bar at the top of
  article pages.
- All animation collapses under `prefers-reduced-motion: reduce`; focus states are
  always visible (`:focus-visible` blue 3px offset ring).

---

## 2. Components & patterns

### Global chrome
- **Utility bar:** slim ink strip above the header — brand line, quick product links,
  live status dot, support reply promise.
- **Site header:** sticky paper/90 blurred bar with logo, primary nav (active item
  marked by red hand underline), search button showing `⌘K`, “Get help” CTA (hidden on
  mobile), and hamburger opening a full-width paper dropdown with oversized serif links
  and Contact/WhatsApp buttons.
- **Command palette / search:** header search opens a modal with keyboard navigation
  (↑↓, Enter, Esc), debounced `/api/search/suggestions` results grouped as article,
  product and category rows. The hero uses `HeroSearch` with the same API.
- **Footer:** cream band with ink link columns, contact card, social icon squares,
  product/topic/resource links, legal links and “Help Center · v2”.

### Content primitives
- **Cards:** `.card` + `.card-interactive`. Header rows often pair an icon tile
  (rounded square, white, ink border, hard shadow) with a serif title.
- **Buttons:** `.btn-base` + one of `btn-primary-hand` (white → red on hover),
  `btn-accent-hand` (red), `btn-ink-hand` (ink → red), `btn-secondary-hand` (muted →
  blue), `btn-ghost-hand`. Icons 18–20px, gap 0.5rem.
- **Eyebrows:** `.eyebrow` pill (ink outline) with optional `eyebrow-red`,
  `eyebrow-blue`, `eyebrow-sun` fills. Small Lucide icon + uppercase label.
- **Forms:** inputs/selects/textareas are white with 2.5px ink border, rounded-xl and
  `shadow-hard-sm`, gaining `shadow-hard` on focus. Labels are bold with red required
  asterisks. Validation errors are red bold under the field.
- **FAQ:** `FaqAccordion` — bordered cards with a circular +/- indicator, one open by
  default, animated chevron/height.
- **Article renderer:** turns typed blocks into `.prose-custom` output — numbered
  step cards with alternating red/blue number coins, green checklists, coloured
  callouts with circled glyphs, styled tables with ink header, copyable code blocks
  with filename tabs, quotes, and hairline dividers.
- **TOC:** desktop sticky rail (`TocRail`) with scroll-spy highlight; mobile
  collapsible `TocDisclosure`.
- **Feedback:** local-first “Was this guide helpful?” panel with thumbs up/down,
  optional comment, share/copy link and a mailto hand-off; vote persisted in
  localStorage per slug.
- **Breadcrumbs:** home icon + chevrons, bold hover pills, current page in serif.

### Layout compositions (no two pages repeat)

| Route | Composition |
| --- | --- |
| `/` | Paper hero with inline search + layered product notebook; scrolling topic ticker; task-first bento journey grid; editorial numbered product index with a “How we write” sticky note; featured guide + ranked list; tabbed topic directory; dark 3-step promise band; date-card updates timeline; split FAQ/contact (dark sticky card + accordion). |
| `/products` | Dark poster header; alternating full-width product “dossier spreads” — tinted glyph panel with facts table, content panel with highlights, platforms, topic pills and actions. |
| `/products/[slug]` | Product-tinted hero (title + glyph); sticky 3-card sidebar (at a glance facts, topics list, dark support card); main column with “Start here” feature card, per-topic guide groups and other manuals. |
| `/categories` | Cream poster header with ghost word; three product blocks, each with a glyph header and dashed divided topic rows. |
| `/categories/[slug]` | Product-tinted header with ghost title; numbered vertical guide timeline; sidebar with product card, sibling topics and other manuals. `getting-started` renders a 3-way product chooser. |
| `/articles` | Cream header with oversized ghost “Guides”; filter panel (search, product chips, sort, topic select); count line; numbered article rows; support CTA band. |
| `/articles/[slug]` | Reading-progress bar; centred article column with optional sticky TOC rail left; tag row, serif display title, meta bar; rendered blocks; feedback panel; prev/next cards; “Keep reading” 2-up; support strip. |
| `/search` | Compact ruled header with large inline search and popular chips; left rail with product + topic filters and support card; right results list; empty state with suggestion chips. |
| `/contact` | Split cream hero (headline + response-times card); 8/4 grid with contact form and guidance rail (post-it checklist, dark “try the manual” card, channels/social card); cream FAQ band. |
| `/contact/confirmation` | Single centred confirmation card with reference badge, what-happens-next tiles and actions. |
| `/privacy`, `/terms` | Single column of numbered ink-bordered legal cards on card background, ending with a dashed contact note. |
| 404 | Oversized ghost “404” with tilted post-it label, doodles, action buttons and popular-start chips. |

---

## 3. Accessibility

- Landmarks: `header`, `nav` (labelled), `main#main-content`, `footer`; skip link.
- Focus ring: 3px blue outline, 2px offset, everywhere (`:focus-visible`).
- Contrast: ink on paper/card and paper on ink pass AA; red is used for large/bold
  accents and white-on-red is reserved for bold labels/buttons.
- Keyboard: mobile menu closes on Esc and locks scroll; command palette supports
  arrows/Enter/Esc and restores focus; TOC/accordion are native buttons with
  `aria-expanded`/`aria-current`.
- Forms: explicit labels, `aria-invalid` via Formspree validation wrappers, error text
  tied to inputs, disabled states while submitting.
- Motion: `prefers-reduced-motion` disables marquee/floaty/wiggle and smooth scrolling.
- Content visibility: reveal animation never hides content permanently.
- Print: article pages hide chrome and flatten shadows for clean output.

---

## 4. Content voice

- Direct, practical, operator-to-operator. Headline voice: “The exact steps to run your
  shop, chats & website.”
- Second person, short sentences, real button names in **bold**, real screen names.
- Callouts are honest: include gotchas (e.g. local HTTP vs HTTPS for PWA install, APK
  checksum warnings, DNS propagation).
- Never invent features or prices. Where something is unknown, say what to check in
  the app instead of guessing.
- Numbers and units: KES/KSh for Aide, USD for OMIX Websites plans; 24-hour times.

---

## 5. Do / Don't

**Do**
- Reach for existing classes/tokens first; keep radii wobbly and shadows hard.
- Give each new page/section a fresh composition; vary the rhythm (split, timeline,
  tabs, bento, dossier).
- Keep ink outlines, dashed dividers and generous air.
- Use real content and derive counts from the catalog.
- Put new component CSS in `@layer components` (utilities must be able to override).

**Don't**
- Don't use soft blurred drop shadows (except the ambient blurred orbs in ink bands).
- Don't mix in standard Tailwind grays/blues or system fonts.
- Don't stack gradients or glassmorphism; the look is flat paper + ink.
- Don't reuse the same hero/card grid across routes.
- Don't hardcode article/product counts or duplicate product facts.
- Don't make the reader scroll past animation-hidden content or remove `.reveal`
  fallbacks.
