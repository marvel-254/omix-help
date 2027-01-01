import type { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    slug: 'aide',
    name: 'Aide',
    shortName: 'Aide POS',
    tagline: 'The offline-first till & shop manager.',
    positioning: 'A point-of-sale and inventory system that keeps selling when the internet stops.',
    description:
      'Aide is an offline-first business management platform built for shops, counters and small branches. Ring up sales with Cash, M-Pesa or Card, track stock and profit, reconcile shifts, and sync to the cloud when you are ready — on web, Android or desktop.',
    audience: 'Shop owners, cashiers, retailers and small branches across Kenya.',
    glyph: 'pos',
    accent: 'red',
    appUrl: 'https://aide.omixsystems.store',
    downloadsUrl: 'https://aide.omixsystems.store/downloads',
    marketingUrl: 'https://aide.omixsystems.store',
    platforms: ['Web / PWA', 'Android APK', 'Windows', 'macOS', 'Linux'],
    highlights: [
      {
        icon: 'wifi-off',
        title: 'Sells fully offline',
        body: 'The till, stock and reports keep working without internet. Data lives in IndexedDB or on the device and syncs later.',
      },
      {
        icon: 'banknote',
        title: 'M-Pesa, Cash & Card',
        body: 'Record every tender type, split bills, calculate change and generate receipts with VAT included.',
      },
      {
        icon: 'boxes',
        title: 'Stock that tracks itself',
        body: 'Products, categories, SKUs and barcodes, CSV import with dry-run, low-stock alerts and audit history.',
      },
      {
        icon: 'chart',
        title: 'Reports & shifts',
        body: 'Revenue, profit, peak hours and payment breakdowns, plus shift opening, cash reconciliation and export.',
      },
    ],
    facts: [
      { label: 'Best for', value: 'Retail & hospitality counters' },
      { label: 'Offline mode', value: 'Full POS, inventory & reports' },
      { label: 'Payments', value: 'Cash · M-Pesa · Card · Split' },
      { label: 'Starting price', value: 'Free forever (1 device, 100 products)' },
    ],
    pricingArticleSlug: 'aide-pricing',
    startArticleSlug: 'getting-started-with-aide',
  },
  {
    slug: 'bro',
    name: 'Bro',
    shortName: 'Bro Chat',
    tagline: 'Private messaging without the noise.',
    positioning: 'A dark, privacy-first messenger with voice notes, groups and HD calls — no algorithmic feed.',
    description:
      'Bro is a messaging app for conversations that feel closer. Send texts, voice notes, reactions, photos and files, run groups with polls and events, make HD voice and video calls, and discover music together. Built with privacy as the default and no engagement-bait feed.',
    audience: 'Friends, communities, teams and interest groups who want private, focused chat.',
    glyph: 'chat',
    accent: 'blue',
    appUrl: 'https://bro.omixsystems.store',
    downloadsUrl: 'https://bro.omixsystems.store/downloads',
    marketingUrl: 'https://bro.omixsystems.store',
    platforms: ['Web / PWA', 'Android APK'],
    highlights: [
      {
        icon: 'message',
        title: 'Rich, fast messaging',
        body: 'Formatting, links, code snippets, @mentions, voice notes with waveform and playback speed, reactions and media.',
      },
      {
        icon: 'users',
        title: 'Groups that decide',
        body: 'Polls, events with RSVPs, pinned announcements, shared media and simple admin roles.',
      },
      {
        icon: 'phone',
        title: 'HD voice & video',
        body: 'WebRTC calls with noise suppression, picture-in-picture, screen sharing on web and full call history.',
      },
      {
        icon: 'shield',
        title: 'Privacy by design',
        body: 'No algorithmic feed, no data sold, E2E-encrypted message content and permissions you control.',
      },
    ],
    facts: [
      { label: 'Best for', value: 'Private & community messaging' },
      { label: 'Encryption', value: 'E2E for message content' },
      { label: 'Calls', value: 'Voice · Video · Screen share' },
      { label: 'Extras', value: 'Polls · Events · Music discovery' },
    ],
    startArticleSlug: 'getting-started-with-bro',
  },
  {
    slug: 'omix-websites',
    name: 'OMIX Websites',
    shortName: 'OMIX Sites',
    tagline: 'Design, publish and host your site.',
    positioning: 'A visual website builder with templates, a CMS, custom domains and a global CDN.',
    description:
      'OMIX Websites lets you launch a professional site without writing code. Start from 50+ templates, edit on a responsive 12-column canvas, publish blog content with an integrated CMS, connect a custom domain with automatic SSL, and ship to a global edge network.',
    audience: 'Small businesses, creators, agencies and anyone launching a fast, hosted website.',
    glyph: 'web',
    accent: 'amber',
    appUrl: 'https://websites.omixsystems.store',
    marketingUrl: 'https://websites.omixsystems.store',
    platforms: ['Web app', 'Global CDN', 'Custom domains'],
    highlights: [
      {
        icon: 'layout',
        title: 'Visual editor',
        body: 'Drag hero, features, pricing, FAQ and contact sections onto a responsive grid and theme everything with tokens.',
      },
      {
        icon: 'pen',
        title: 'Built-in CMS & blog',
        body: 'Rich pages and posts with categories, tags, SEO fields, scheduling, drafts and an automatic RSS feed.',
      },
      {
        icon: 'globe',
        title: 'Domains & SSL',
        body: 'Bring your own domain, verify with a CNAME or A record, and get automatic Let’s Encrypt certificates.',
      },
      {
        icon: 'rocket',
        title: 'Edge performance',
        body: 'Deploy to 35+ edge locations with image optimization, Brotli, HTTP/3, preview deploys and one-click rollback.',
      },
    ],
    facts: [
      { label: 'Best for', value: 'Business, portfolio & content sites' },
      { label: 'Trial', value: '14 days on every plan' },
      { label: 'Paid from', value: '$12 / month (Personal)' },
      { label: 'Hosting', value: 'Global CDN + free SSL' },
    ],
    pricingArticleSlug: 'deployment-hosting-omix-websites',
    startArticleSlug: 'getting-started-with-omix-websites',
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.slug, p]),
);

export function getProduct(slug: string): Product | undefined {
  return PRODUCT_MAP[slug];
}
