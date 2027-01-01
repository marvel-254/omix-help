import type { Category } from './types';

// Slugs are globally unique so /categories/[slug] resolves to exactly one
// topic. The three products each shipped a "getting-started" category in the
// database; those are namespaced here (aide-getting-started, ...). The other
// slugs already were unique and are kept identical to preserve old URLs.
export const CATEGORIES: Category[] = [
  // ---- Aide ----
  {
    slug: 'aide-getting-started',
    legacySlug: 'getting-started',
    name: 'Getting Started',
    description: 'Install Aide, create your business and make your first offline sale.',
    productSlug: 'aide',
    icon: 'rocket',
    order: 1,
  },
  {
    slug: 'point-of-sale',
    name: 'Point of Sale',
    description: 'The till screen, basket, payments, discounts, receipts and shifts.',
    productSlug: 'aide',
    icon: 'receipt',
    order: 2,
  },
  {
    slug: 'inventory',
    name: 'Inventory',
    description: 'Products, categories, CSV import, stock counts and low-stock alerts.',
    productSlug: 'aide',
    icon: 'boxes',
    order: 3,
  },
  {
    slug: 'reports-shifts',
    name: 'Reports & Shifts',
    description: 'Sales and profit reports, shift reconciliation and data export.',
    productSlug: 'aide',
    icon: 'chart',
    order: 4,
  },
  {
    slug: 'pricing-plans',
    name: 'Pricing & Plans',
    description: 'Free, Growth and Business plans in KES, upgrades and billing FAQ.',
    productSlug: 'aide',
    icon: 'credit-card',
    order: 5,
  },

  // ---- Bro ----
  {
    slug: 'bro-getting-started',
    legacySlug: 'getting-started',
    name: 'Getting Started',
    description: 'Install Bro on Android or web and send your first message.',
    productSlug: 'bro',
    icon: 'rocket',
    order: 1,
  },
  {
    slug: 'messaging',
    name: 'Messaging & Media',
    description: 'Texts, voice notes, reactions, photos, files and GIFs.',
    productSlug: 'bro',
    icon: 'message',
    order: 2,
  },
  {
    slug: 'groups-circles',
    name: 'Groups & Circles',
    description: 'Group chats, polls, events, announcements and shared media.',
    productSlug: 'bro',
    icon: 'users',
    order: 3,
  },
  {
    slug: 'voice-video',
    name: 'Voice & Video',
    description: 'HD calls, screen sharing, picture-in-picture and call history.',
    productSlug: 'bro',
    icon: 'phone',
    order: 4,
  },
  {
    slug: 'privacy-security',
    name: 'Privacy & Security',
    description: 'Encryption, permissions, the no-algorithm feed and connected AI.',
    productSlug: 'bro',
    icon: 'shield',
    order: 5,
  },
  {
    slug: 'discover',
    name: 'Discover',
    description: 'Music from SoundCloud, Audius and Bandcamp, shared into chat.',
    productSlug: 'bro',
    icon: 'music',
    order: 6,
  },

  // ---- OMIX Websites ----
  {
    slug: 'websites-getting-started',
    legacySlug: 'getting-started',
    name: 'Getting Started',
    description: 'Sign up, choose a template, customize, connect a domain and publish.',
    productSlug: 'omix-websites',
    icon: 'rocket',
    order: 1,
  },
  {
    slug: 'templates-design',
    name: 'Templates & Design',
    description: 'The visual editor, design tokens, responsive layout and custom CSS.',
    productSlug: 'omix-websites',
    icon: 'palette',
    order: 2,
  },
  {
    slug: 'content-management',
    name: 'Content & Blog',
    description: 'Pages, blog posts, categories, SEO fields and publishing tools.',
    productSlug: 'omix-websites',
    icon: 'pen',
    order: 3,
  },
  {
    slug: 'deployment-hosting',
    name: 'Deployment & Hosting',
    description: 'The global edge network, domains, SSL, performance and rollbacks.',
    productSlug: 'omix-websites',
    icon: 'globe',
    order: 4,
  },
];

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c]),
);

export function getCategory(slug: string): Category | undefined {
  return CATEGORY_MAP[slug];
}

export function categoriesForProduct(productSlug: string): Category[] {
  return CATEGORIES.filter((c) => c.productSlug === productSlug).sort((a, b) => a.order - b.order);
}
