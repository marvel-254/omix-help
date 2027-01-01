import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { SITE, SOCIAL_LINKS } from '@/content/site';
import { PRODUCTS } from '@/content/products';
import { LogoMark } from '@/components/brand/art';
import { WhatsAppIcon } from '@/components/brand/icon';

const TOPIC_LINKS = [
  { href: '/categories/aide-getting-started', label: 'Aide quickstart' },
  { href: '/categories/point-of-sale', label: 'Point of sale' },
  { href: '/categories/messaging', label: 'Bro messaging' },
  { href: '/categories/voice-video', label: 'Calls & video' },
  { href: '/categories/websites-getting-started', label: 'Website builder' },
  { href: '/categories/deployment-hosting', label: 'Hosting & domains' },
];

const RESOURCE_LINKS = [
  { href: '/articles', label: 'All guides' },
  { href: '/categories', label: 'Browse topics' },
  { href: '/products', label: 'Products' },
  { href: '/search', label: 'Search the manual' },
  { href: '/contact', label: 'Contact support' },
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms of service' },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 border-t-[3px] border-ink bg-cream">
      {/* top dashed stitch */}
      <div className="h-2 w-full bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_14px,transparent_14px_26px)] opacity-15" aria-hidden />

      <div className="container-x py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="OMIX Help home">
              <LogoMark className="h-12 w-12" />
              <span className="font-serif text-3xl font-bold tracking-tight">
                OMIX <span className="text-accent">Help</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink-soft">
              {SITE.tagline} Practical, step-by-step guides written from the real product
              workflows — no filler, no runaround.
            </p>

            <div className="mt-6 space-y-3 text-lg">
              <a
                href={`mailto:${SITE.supportEmail}`}
                className="group flex items-center gap-3 font-bold transition-colors hover:text-accent"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-card shadow-hard-sm transition-transform group-hover:-rotate-6">
                  <Mail className="h-5 w-5" />
                </span>
                {SITE.supportEmail}
              </a>
              <a
                href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 font-bold transition-colors hover:text-leaf"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-leaf-soft shadow-hard-sm transition-transform group-hover:rotate-6">
                  <WhatsAppIcon className="h-5 w-5 text-leaf" />
                </span>
                WhatsApp {SITE.whatsappDisplay}
              </a>
              <p className="flex items-center gap-3 text-base text-ink-soft">
                <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-card shadow-hard-sm">
                  <MapPin className="h-5 w-5" />
                </span>
                Built in {SITE.region}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-card shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-postit hover:shadow-hard"
                >
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden>
                    <path d={social.iconPath} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <nav aria-label="Products" className="lg:col-span-2">
            <h3 className="eyebrow mb-5">Products</h3>
            <ul className="space-y-1">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="group inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-lg transition-colors hover:bg-card hover:text-accent"
                  >
                    {p.name}
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="inline-flex items-center gap-1.5 px-2 py-1.5 text-lg font-bold text-blue-deep underline decoration-wavy decoration-accent underline-offset-4">
                  All products
                </Link>
              </li>
            </ul>
          </nav>

          {/* Topics */}
          <nav aria-label="Popular topics" className="lg:col-span-2">
            <h3 className="eyebrow eyebrow-blue mb-5">Topics</h3>
            <ul className="space-y-1">
              {TOPIC_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-block rounded-lg px-2 py-1.5 text-lg transition-colors hover:bg-card hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resources" className="lg:col-span-3">
            <h3 className="eyebrow eyebrow-red mb-5">Resources</h3>
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {RESOURCE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-block rounded-lg px-2 py-1.5 text-lg transition-colors hover:bg-card hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE.mainSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-lg transition-colors hover:bg-card hover:text-accent"
                >
                  OMIX main site <ArrowUpRight className="h-4 w-4" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.statusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-lg transition-colors hover:bg-card hover:text-accent"
                >
                  System status <ArrowUpRight className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t-[3px] border-dashed border-ink/25 pt-7 md:flex-row md:items-center">
          <p className="text-base text-ink-soft">
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
            <Link href="/privacy" className="font-bold hover:text-accent">Privacy</Link>
            <Link href="/terms" className="font-bold hover:text-accent">Terms</Link>
            <Link href="/contact" className="font-bold hover:text-accent">Support</Link>
            <span className="hidden items-center gap-2 text-ink-soft sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden />
              Help Center · v2
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
