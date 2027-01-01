import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  Clock,
  CalendarDays,
  Sparkles,
} from 'lucide-react';
import {
  PRODUCTS,
  getProductWithCounts,
  getArticleBySlug,
  getArticleItemsByCategory,
  SITE,
} from '@/content';
import { ProductGlyph, SparkDoodle } from '@/components/brand/art';
import { Icon } from '@/components/brand/icon';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { Reveal } from '@/components/ui/reveal';
import { cn, formatDate } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductWithCounts(slug);
  if (!product) return { title: 'Product not found' };
  return {
    title: `${product.name} Manual`,
    description: `${product.positioning} ${product.description.slice(0, 130)}`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} Manual · OMIX Help`,
      description: product.positioning,
      url: `/products/${product.slug}`,
    },
  };
}

const ACCENT_BG: Record<string, string> = {
  red: 'bg-red-soft',
  blue: 'bg-blue-soft',
  amber: 'bg-amber-soft',
};

const ACCENT_TAG: Record<string, string> = {
  red: 'bg-accent text-white',
  blue: 'bg-blue text-white',
  amber: 'bg-amber text-white',
};

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductWithCounts(slug);
  if (!product) notFound();

  const startArticle = getArticleBySlug(product.startArticleSlug);
  const pricingArticle = product.pricingArticleSlug
    ? getArticleBySlug(product.pricingArticleSlug)
    : undefined;
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <div>
      {/* Hero */}
      <section className={cn('relative overflow-hidden border-b-[3px] border-ink', ACCENT_BG[product.accent])}>
        <div className="container-x py-9 sm:py-12">
          <Breadcrumbs
            items={[
              { label: 'Products', href: '/products' },
              { label: product.name },
            ]}
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border-2 border-ink px-3.5 py-1 text-sm font-bold shadow-hard-sm',
                  ACCENT_TAG[product.accent],
                )}
              >
                <Icon name={product.glyph === 'pos' ? 'store' : product.glyph === 'chat' ? 'chat' : 'globe'} className="h-4 w-4" />
                {product.shortName}
              </span>
              <h1 className="mt-5 text-[2.9rem] font-bold leading-[0.98] tracking-[-0.035em] sm:text-[4.6rem]">
                {product.name}
              </h1>
              <p className="mt-3 font-serif text-2xl font-bold text-ink/80 sm:text-[1.9rem]">
                {product.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                {product.positioning}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {startArticle && (
                  <Link href={`/articles/${startArticle.slug}`} className="btn-base btn-ink-hand text-lg">
                    Start here <ArrowRight className="h-5 w-5" />
                  </Link>
                )}
                <a
                  href={product.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-primary-hand text-lg"
                >
                  Open {product.shortName} <ExternalLink className="h-5 w-5" />
                </a>
                {product.downloadsUrl && (
                  <a
                    href={product.downloadsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-primary-hand text-lg"
                  >
                    <Download className="h-5 w-5" /> Download
                  </a>
                )}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[380px]">
                <div className="grid place-items-center rounded-[30px] border-[3px] border-ink bg-card p-4 shadow-hard-lg">
                  <ProductGlyph
                    glyph={product.glyph}
                    accent={product.accent}
                    className="h-auto w-full"
                  />
                </div>
                <SparkDoodle className="absolute -right-4 -top-6 h-12 w-12 text-ink/70" />
                <span className="absolute -bottom-4 -left-3 rotate-[-4deg] rounded-xl border-2 border-ink bg-postit px-3 py-1.5 font-serif text-sm font-bold shadow-hard-sm">
                  {product.articleCount} guides · {product.categories.length} topics
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-spacing">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="card p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border-2 border-ink bg-cream shadow-hard-sm">
                    <Icon name="info" className="h-4.5 w-4.5 text-accent" />
                  </span>
                  <h2 className="font-serif text-xl font-bold">At a glance</h2>
                </div>
                <dl className="space-y-3">
                  {product.facts.map((fact) => (
                    <div key={fact.label} className="border-b-2 border-dashed border-ink/10 pb-3 last:border-0 last:pb-0">
                      <dt className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink-soft">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 text-[1rem] font-bold leading-snug">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {product.platforms.map((p) => (
                    <span key={p} className="tag tag-soft !px-2 !py-1 !text-[0.72rem]">
                      {p}
                    </span>
                  ))}
                </div>
                {pricingArticle && (
                  <Link
                    href={`/articles/${pricingArticle.slug}`}
                    className="mt-5 flex items-center justify-between gap-2 rounded-xl border-2 border-ink bg-postit px-3.5 py-2.5 text-[0.95rem] font-bold shadow-hard-sm transition-all hover:-translate-y-0.5"
                  >
                    Read pricing &amp; plans
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>

              <div className="card p-6">
                <h2 className="mb-4 font-serif text-xl font-bold">Topics</h2>
                <ul className="space-y-1">
                  {product.categories.map((cat, i) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/categories/${cat.slug}`}
                        className="group flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors hover:bg-cream"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 border-ink bg-card text-sm font-bold shadow-hard-sm">
                          {i + 1}
                        </span>
                        <span className="min-w-0 flex-1 text-[0.98rem] font-bold leading-tight group-hover:text-accent">
                          {cat.name}
                        </span>
                        <span className="text-sm text-ink-soft">{cat.articleCount}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border-[3px] border-ink bg-ink p-6 text-paper shadow-hard">
                <h2 className="font-serif text-[1.5rem] font-bold leading-tight">
                  Need a hand with {product.name}?
                </h2>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-paper/75">
                  Send us your device, version and what you tried. We reply within one business day.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(`Hello OMIX, I need help with ${product.name}: `)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-accent-hand w-full text-base"
                  >
                    WhatsApp us
                  </a>
                  <Link
                    href="/contact"
                    className="btn-base w-full border-ink bg-paper text-base text-ink shadow-hard-sm"
                  >
                    Contact form
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="space-y-14 lg:col-span-8 xl:col-span-9">
            {/* Start here */}
            {startArticle && (
              <Reveal>
                <section aria-labelledby="start-heading">
                  <span className="eyebrow">
                    <Sparkles className="h-3.5 w-3.5" /> Begin here
                  </span>
                  <h2 id="start-heading" className="mt-3 text-[2rem] font-bold leading-tight sm:text-[2.5rem]">
                    Your first 10 minutes with {product.name}.
                  </h2>
                  <Link
                    href={`/articles/${startArticle.slug}`}
                    className="card card-interactive group mt-6 flex flex-col gap-5 p-7 sm:flex-row sm:items-center"
                  >
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink bg-postit shadow-hard-sm transition-transform group-hover:-rotate-6">
                      <Icon name="rocket" className="h-8 w-8 text-accent" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-2xl font-bold leading-snug group-hover:text-accent sm:text-[1.8rem]">
                        {startArticle.title}
                      </span>
                      <span className="mt-1.5 block text-[1.02rem] leading-relaxed text-ink-soft">
                        {startArticle.summary}
                      </span>
                      <span className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-bold text-ink-soft">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-4 w-4" /> {startArticle.readingTime} min read
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-4 w-4" /> Updated {formatDate(startArticle.updatedAt)}
                        </span>
                      </span>
                    </span>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-card shadow-hard-sm transition-all group-hover:rotate-45 group-hover:bg-accent group-hover:text-white">
                      <ArrowUpRight className="h-6 w-6" />
                    </span>
                  </Link>
                </section>
              </Reveal>
            )}

            {/* Topics with their guides */}
            <section aria-labelledby="topics-heading">
              <Reveal>
                <span className="eyebrow eyebrow-blue">Everything covered</span>
                <h2 id="topics-heading" className="mt-3 text-[2rem] font-bold leading-tight sm:text-[2.5rem]">
                  Guides by topic.
                </h2>
              </Reveal>

              <div className="mt-8 space-y-5">
                {product.categories.map((cat, ci) => {
                  const guides = getArticleItemsByCategory(cat.slug);
                  return (
                    <Reveal key={cat.slug} index={Math.min(ci, 5)}>
                      <section className="overflow-hidden rounded-[24px] border-[2.5px] border-ink bg-card shadow-hard-sm">
                        <div className="flex items-center gap-4 border-b-2 border-dashed border-ink/15 bg-cream px-5 py-4 sm:px-6">
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-card shadow-hard-sm">
                            <Icon name={cat.icon} className="h-5 w-5 text-accent" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-serif text-[1.35rem] font-bold leading-tight">
                              {cat.name}
                            </h3>
                            <p className="text-[0.95rem] leading-snug text-ink-soft">{cat.description}</p>
                          </div>
                          <Link
                            href={`/categories/${cat.slug}`}
                            className="hidden shrink-0 items-center gap-1.5 rounded-full border-2 border-ink bg-card px-3.5 py-1.5 text-sm font-bold shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-postit sm:inline-flex"
                          >
                            Topic page <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                        <ul className="divide-y-2 divide-dashed divide-ink/10">
                          {guides.map((guide, gi) => (
                            <li key={guide.slug}>
                              <Link
                                href={`/articles/${guide.slug}`}
                                className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-cream sm:px-6"
                              >
                                <span className="w-7 shrink-0 text-center font-serif text-xl font-bold text-ink/25 group-hover:text-accent">
                                  {gi + 1}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block font-serif text-[1.15rem] font-bold leading-snug group-hover:text-accent">
                                    {guide.title}
                                  </span>
                                  <span className="mt-0.5 line-clamp-1 block text-[0.95rem] text-ink-soft">
                                    {guide.summary}
                                  </span>
                                </span>
                                <span className="hidden shrink-0 items-center gap-1.5 text-sm text-ink-soft sm:inline-flex">
                                  <Clock className="h-4 w-4" /> {guide.readingTime} min
                                </span>
                                <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-soft transition-all group-hover:rotate-45 group-hover:text-accent" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </section>
                    </Reveal>
                  );
                })}
              </div>
            </section>

            {/* Other manuals */}
            <section aria-labelledby="other-heading">
              <h2 id="other-heading" className="font-serif text-xl font-bold text-ink-soft">
                Keep exploring
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {otherProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="card card-interactive group flex items-center gap-4 p-5"
                  >
                    <span className={cn('grid h-16 w-20 shrink-0 place-items-center rounded-2xl border-2 border-ink p-1.5', ACCENT_BG[p.accent])}>
                      <ProductGlyph glyph={p.glyph} accent={p.accent} className="h-12 w-auto" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-xl font-bold group-hover:text-accent">
                        {p.name}
                      </span>
                      <span className="block text-sm text-ink-soft">{p.tagline}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
