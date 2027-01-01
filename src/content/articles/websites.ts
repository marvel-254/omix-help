import type { Article } from '../types';

export const websitesArticles: Article[] = [
  {
    slug: 'getting-started-with-omix-websites',
    title: 'Getting Started with OMIX Websites',
    summary:
      'Go from signup to a live site: choose a plan and template, customise in the visual editor, add content, connect a domain and publish.',
    productSlug: 'omix-websites',
    categorySlug: 'websites-getting-started',
    readingTime: 11,
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-23',
    order: 1,
    featured: true,
    keywords: ['website builder', 'template', 'visual editor', 'domain', 'publish', 'trial', 'pricing', 'cdn', 'ssl'],
    body: [
      {
        type: 'p',
        text: 'OMIX Websites takes you from a blank canvas to a published, fast website in six steps. Every paid plan starts with a 14-day trial, includes a custom domain and free SSL, and ships on a global CDN.',
      },
      { type: 'h2', text: 'Step 1 — Sign up and choose a plan' },
      {
        type: 'p',
        text: 'Create your account at **websites.omixsystems.store**. The trial unlocks the builder so you can design before paying.',
      },
      {
        type: 'table',
        head: ['Feature', 'Personal', 'Professional', 'Business'],
        rows: [
          ['Price', '$12 / month', '$29 / month', '$79 / month'],
          ['Sites', '1', '5', 'Unlimited'],
          ['Pages per site', '10', '100', 'Unlimited'],
          ['Custom domain', 'Yes', 'Yes', 'Yes'],
          ['CDN bandwidth', '10 GB', '100 GB', 'Unlimited'],
          ['Form submissions', '100 / month', '1,000 / month', 'Unlimited'],
          ['Edge functions', '—', '—', 'Yes'],
        ],
      },
      { type: 'h2', text: 'Step 2 — Pick a template' },
      {
        type: 'p',
        text: 'Browse 50+ professionally designed templates grouped by use case. Every template is responsive and built on the same token system, so global style changes apply instantly.',
      },
      {
        type: 'ul',
        items: [
          '**Business** — agency, consulting, SaaS and local business.',
          '**Portfolio** — designer, developer, photographer and creative.',
          '**E-commerce** — product showcase, digital downloads and services.',
          '**Blog** — personal, magazine, newsletter and documentation.',
          '**Landing page** — waitlist, launch, event and webinar.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Want total control?',
        text: 'Start from **Blank Canvas** — a minimal starter with just a header, footer and responsive grid, ready for your own sections.',
      },
      { type: 'h2', text: 'Step 3 — Customise in the visual editor' },
      {
        type: 'p',
        text: 'Drag pre-built sections — Hero, Features, Testimonials, Pricing, FAQ and Contact — onto a responsive 12-column grid. Select any element to edit text, links, images and styling inline.',
      },
      { type: 'h3', text: 'Design tokens' },
      {
        type: 'ul',
        items: [
          '**Colors** — primary, secondary, accent and semantic success/warning/error.',
          '**Typography** — heading and body fonts with a fluid `clamp()` scale.',
          '**Spacing** — base unit, section padding and container width.',
          '**Radius** — none, subtle, rounded and pill.',
          '**Shadows** — five elevation levels for depth.',
        ],
      },
      {
        type: 'p',
        text: 'Because styles are token-driven, changing the primary color or heading font once updates every page and component.',
      },
      { type: 'h2', text: 'Step 4 — Add pages and content' },
      {
        type: 'p',
        text: 'Create pages with clean URLs such as `/about`, `/services/web-design` or `/blog/getting-started`. Use the built-in CMS for blog posts, categories, tags, SEO fields and scheduled publishing. See **Content & Blog** for the full workflow.',
      },
      { type: 'h2', text: 'Step 5 — Connect your domain' },
      {
        type: 'steps',
        items: [
          { title: 'Open Domains', body: 'Go to **Settings → Domains** and choose **Add Domain**.' },
          { title: 'Enter the domain', body: 'Use your root domain or a subdomain such as `www.example.com`.' },
          { title: 'Configure DNS', body: 'Copy the CNAME or A record shown and add it at your DNS provider.' },
          { title: 'Verify', body: 'Click **Verify**. SSL is issued automatically via Let’s Encrypt.' },
          { title: 'Harden', body: 'Enable **Force HTTPS** and the **www redirect** if desired.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'DNS timing',
        text: 'Verification and certificate issuance usually take 5–30 minutes, but some registrars take up to 48 hours. Check status in the Domains panel and confirm your records have propagated.',
      },
      { type: 'h2', text: 'Step 6 — Publish' },
      {
        type: 'p',
        text: 'Click **Publish** in the top bar. OMIX Websites builds and deploys your site to the global CDN with automatic WebP/AVIF image conversion, Brotli compression and HTTP/3. You can roll back to any previous deployment from the deployments panel.',
      },
      {
        type: 'callout',
        tone: 'success',
        title: 'You are live',
        text: 'After the first publish, revisit the editor anytime and publish changes. Preview deployments let you test a branch or edit before pushing to your live domain.',
      },
    ],
  },
  {
    slug: 'templates-design-customization',
    title: 'Templates & Design Customization',
    summary:
      'Master the token-based design system, responsive layout controls, component variants and custom CSS injection on Professional and Business plans.',
    productSlug: 'omix-websites',
    categorySlug: 'templates-design',
    readingTime: 10,
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-20',
    order: 1,
    keywords: ['templates', 'design tokens', 'css', 'responsive', 'typography', 'colors', 'components', 'variants', 'custom css'],
    body: [
      {
        type: 'p',
        text: 'OMIX Websites uses a token-based design system. Tokens are the single source of truth for color, type, spacing, radius and shadow — edit a token once and the change propagates across every page and component.',
      },
      { type: 'h2', text: 'Color tokens' },
      {
        type: 'table',
        head: ['Token', 'Purpose', 'Default light', 'Dark value'],
        rows: [
          ['--color-primary', 'Primary actions and links', '#2563EB', '#3B82F6'],
          ['--color-secondary', 'Secondary UI', '#64748B', '#94A3B8'],
          ['--color-accent', 'Highlights', '#0891B2', '#22D3EE'],
          ['--color-success', 'Positive states', '#059669', '#34D399'],
          ['--color-warning', 'Caution states', '#D97706', '#FBBF24'],
          ['--color-error', 'Destructive actions', '#DC2626', '#EF4444'],
          ['--color-bg', 'Page background', '#FFFFFF', '#0B1020'],
          ['--color-text', 'Primary text', '#111111', '#F1F5F9'],
          ['--color-border', 'Dividers and inputs', '#E2E8F0', '#1E293B'],
        ],
      },
      { type: 'h2', text: 'Typography scale' },
      {
        type: 'p',
        text: 'Headings and body text use a fluid scale built with `clamp()`, so type grows smoothly between mobile and desktop instead of jumping at breakpoints. Set the heading font, body font and base size under **Theme → Typography**.',
      },
      { type: 'h2', text: 'Responsive layout' },
      {
        type: 'ul',
        items: [
          'Every section runs on a 12-column grid with configurable gutters.',
          'Use the device switcher to preview desktop, tablet and mobile.',
          'Most sections reflow to a single column on small screens automatically.',
          'Fine-tune alignment, spacing and visibility per breakpoint where needed.',
        ],
      },
      { type: 'h2', text: 'Component variants' },
      {
        type: 'p',
        text: 'Elements such as buttons, cards and forms expose variants (for example solid, outline or ghost) and size options. Variants consume tokens, so they stay on-brand even when you swap palettes.',
      },
      { type: 'h2', text: 'Custom CSS injection' },
      {
        type: 'p',
        text: 'On Professional and Business plans, open **Settings → Advanced → Custom CSS** to add global styles. Custom CSS loads after the theme stylesheet, so you can override tokens or add bespoke effects.',
      },
      {
        type: 'code',
        lang: 'css',
        filename: 'custom.css',
        code: `/* Re-brand the primary color globally */
:root {
  --color-primary: #7c3aed;
}

/* Add a gentle entrance to revealed sections */
.reveal {
  opacity: 0;
  animation: fade-in-up 0.6s ease forwards;
}
.reveal:nth-child(1) { animation-delay: 0ms; }
.reveal:nth-child(2) { animation-delay: 100ms; }
.reveal:nth-child(3) { animation-delay: 200ms; }

@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}`,
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Scope your overrides',
        text: 'Prefer changing design tokens over restyling every component. Keep custom CSS small and commented, and test on mobile — broad selectors can unintentionally affect forms, dialogs and the editor preview.',
      },
      { type: 'h2', text: 'Design workflow tips' },
      {
        type: 'checklist',
        items: [
          'Pick one heading font and one body font; avoid more than two families.',
          'Keep body text at 16px or larger for readability.',
          'Use spacing tokens consistently rather than arbitrary margins.',
          'Check contrast for text on colored backgrounds.',
          'Preview on a real phone before publishing.',
        ],
      },
    ],
  },
  {
    slug: 'managing-content-blog',
    title: 'Managing Pages, Blog Posts & SEO',
    summary:
      'Create pages and blog posts in the block editor, organise with categories and tags, add SEO and social metadata, schedule publishing and manage drafts.',
    productSlug: 'omix-websites',
    categorySlug: 'content-management',
    readingTime: 8,
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-24',
    order: 1,
    keywords: ['cms', 'blog', 'pages', 'seo', 'categories', 'tags', 'draft', 'schedule', 'rss', 'og image', 'sitemap'],
    body: [
      {
        type: 'p',
        text: 'OMIX Websites includes a block-based CMS, so marketing pages and long-form articles live in the same place as your site. This guide covers the day-to-day content workflow.',
      },
      { type: 'h2', text: 'Create a page or post' },
      {
        type: 'steps',
        items: [
          { title: 'Open Content', body: 'In the dashboard go to **Content → Pages** for site pages or **Content → Posts** for blog articles.' },
          { title: 'New item', body: 'Click **New Page** or **New Post** and enter a title.' },
          { title: 'Build with blocks', body: 'Add headings, paragraphs, images, code, callouts, tables, quotes and embeds.' },
          { title: 'Set the URL', body: 'Edit the slug to keep URLs short and descriptive, for example `/blog/launch-notes`.' },
          { title: 'Save or publish', body: 'Save a draft, schedule for later, or publish immediately.' },
        ],
      },
      { type: 'h2', text: 'Organise content' },
      {
        type: 'ul',
        items: [
          '**Categories** group posts by broad topic (for example Product, Tutorials, Company).',
          '**Tags** connect finer subjects across categories.',
          'Use a consistent slug format and avoid changing published URLs without a redirect.',
          'Pin important posts or mark them featured for homepage sections.',
        ],
      },
      { type: 'h2', text: 'SEO fields' },
      {
        type: 'p',
        text: 'Each page and post has dedicated SEO settings. Fill them in before publishing to control how the site appears in search and when shared.',
      },
      {
        type: 'checklist',
        items: [
          'SEO title (around 50–60 characters) with the primary keyword near the front.',
          'Meta description (around 140–160 characters) that summarises the page.',
          'Social / Open Graph title, description and image (1200×630 recommended).',
          'Canonical URL when republishing or cross-posting.',
          'Descriptive alt text for every image.',
        ],
      },
      { type: 'h2', text: 'Publishing tools' },
      {
        type: 'ul',
        items: [
          '**Drafts** keep work-in-progress content private.',
          '**Scheduled publishing** releases a post at a chosen date and time.',
          'An **RSS feed** is generated automatically for the blog.',
          'The sitemap updates as pages and posts are published.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Content structure that ranks',
        text: 'Use one clear H1, logical H2 sections, short paragraphs, descriptive subheadings and real examples. Internal links between related posts help both readers and search engines.',
      },
      { type: 'h2', text: 'Media library' },
      {
        type: 'p',
        text: 'Upload images once and reuse them across pages. The platform generates responsive sizes and serves modern formats (WebP/AVIF) through the CDN. Name files descriptively before uploading — `pos-receipt-mpesa.png` beats `IMG_4821.png` for both SEO and organisation.',
      },
    ],
  },
  {
    slug: 'deployment-hosting-omix-websites',
    title: 'Deployment, Hosting & Performance',
    summary:
      'Understand the global edge network, the deploy and rollback workflow, edge functions, custom domains, SSL and the performance targets OMIX Websites hits.',
    productSlug: 'omix-websites',
    categorySlug: 'deployment-hosting',
    readingTime: 10,
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-22',
    order: 1,
    featured: true,
    keywords: ['deployment', 'hosting', 'cdn', 'edge', 'ssl', 'domain', 'rollback', 'performance', 'lcp', 'edge functions', 'http3'],
    body: [
      {
        type: 'p',
        text: 'Every OMIX Website deploys to a global edge network spanning 35+ locations across six continents. Visitors are routed to the nearest point of presence, which keeps latency low regardless of where your audience is.',
      },
      { type: 'h2', text: 'Deployment workflow' },
      {
        type: 'steps',
        items: [
          { title: 'Trigger a publish', body: 'Click **Publish** in the editor, or merge to the connected main branch.' },
          { title: 'Build', body: 'The pipeline runs type checks, optimises assets and generates static HTML.' },
          { title: 'Deploy to the edge', body: 'The new version propagates to edge locations, typically within 30–60 seconds.' },
          { title: 'Smoke tests', body: 'Critical paths are checked automatically (HTTP 200 responses and key pages).' },
          { title: 'Roll back if needed', body: 'Restore any previous deployment with one click from the deployments list.' },
        ],
      },
      { type: 'h2', text: 'Preview deployments' },
      {
        type: 'p',
        text: 'Branches and unpublished edits can generate preview URLs, so reviewers see the exact build before it reaches your custom domain. Preview deployments share the same CDN and HTTPS as production.',
      },
      { type: 'h2', text: 'Edge functions (Business)' },
      {
        type: 'p',
        text: 'Business plans can run small serverless functions at the edge for personalisation, A/B testing, geolocation or lightweight auth. Functions run close to the visitor and can intercept or augment requests.',
      },
      {
        type: 'code',
        lang: 'typescript',
        filename: 'edge-functions/auth.ts',
        code: `// Example: protect /dashboard at the edge
export default async function handler(request: Request) {
  const cookie = request.headers.get('cookie') ?? '';
  const session = await verifySession(cookie);

  if (!session && new URL(request.url).pathname.startsWith('/dashboard')) {
    return Response.redirect(new URL('/login', request.url));
  }

  return fetch(request);
}`,
      },
      { type: 'h2', text: 'Custom domains and SSL' },
      {
        type: 'ul',
        items: [
          'Add root or subdomains under **Settings → Domains**.',
          'Point DNS using the provided CNAME or A record.',
          'Certificates are issued and renewed automatically with Let’s Encrypt.',
          'Enable HTTPS enforcement and www/root redirects as needed.',
        ],
      },
      { type: 'h2', text: 'Performance' },
      {
        type: 'p',
        text: 'Sites are optimised by default: images convert to WebP/AVIF, assets compress with Brotli, responses travel over HTTP/3, and static pages are cached at the edge. Typical field metrics are well inside recommended thresholds.',
      },
      {
        type: 'table',
        head: ['Metric', 'Recommended target', 'Typical OMIX result'],
        rows: [
          ['Largest Contentful Paint (LCP)', '≤ 2.5 s', '~1.2 s'],
          ['Interaction to Next Paint (INP)', '≤ 200 ms', '~45 ms'],
          ['Cumulative Layout Shift (CLS)', '≤ 0.1', '~0.02'],
          ['Time to First Byte (TTFB)', '≤ 800 ms', '~120 ms at the edge'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Keep it fast as you grow',
        text: 'Compress images before upload, avoid embedding too many third-party scripts, lazy-load below-the-fold media, and review the performance panel after adding embeds such as video or analytics.',
      },
      { type: 'h2', text: 'Uptime and status' },
      {
        type: 'p',
        text: 'The edge network is monitored continuously. If something goes wrong, the status page reports active incidents and scheduled maintenance. For application-level questions about your site, use the OMIX Help contact channels.',
      },
    ],
  },
];
