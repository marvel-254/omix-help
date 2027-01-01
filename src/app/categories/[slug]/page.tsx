import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Clock, CalendarDays, ChevronRight } from 'lucide-react';
import {
  CATEGORIES,
  getCategory,
  getArticleItemsByCategory,
  getProduct,
  categoriesForProduct,
  PRODUCTS,
} from '@/content';
import { Icon } from '@/components/brand/icon';
import { ProductGlyph } from '@/components/brand/art';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { Reveal } from '@/components/ui/reveal';
import { cn, formatDate } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [
    ...CATEGORIES.map((c) => ({ slug: c.slug })),
    { slug: 'getting-started' },
  ];
}

const LEGACY_GETTING_STARTED = ['aide-getting-started', 'bro-getting-started', 'websites-getting-started'];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === 'getting-started') {
    return {
      title: 'Getting Started',
      description: 'Choose the getting-started guide for Aide, Bro or OMIX Websites.',
      alternates: { canonical: '/categories/getting-started' },
    };
  }
  const category = getCategory(slug);
  if (!category) return { title: 'Topic not found' };
  const product = getProduct(category.productSlug);
  return {
    title: `${category.name} · ${product?.name ?? 'OMIX'}`,
    description: `${category.description} Guides for ${product?.name ?? 'OMIX'} in this topic.`,
    alternates: { canonical: `/categories/${category.slug}` },
    openGraph: {
      title: `${category.name} · ${product?.name ?? 'OMIX'} · OMIX Help`,
      description: category.description,
      url: `/categories/${category.slug}`,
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

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  // Legacy disambiguation: the old database shared "getting-started" across
  // all three products. Offer a clear fork instead of a 404.
  if (slug === 'getting-started') {
    const options = LEGACY_GETTING_STARTED.map((s) => getCategory(s)).filter(
      (c): c is NonNullable<typeof c> => Boolean(c),
    );
    return (
      <div className="section-spacing">
        <div className="container-x max-w-5xl">
          <Breadcrumbs items={[{ label: 'Topics', href: '/categories' }, { label: 'Getting Started' }]} />
          <span className="eyebrow">Choose a product</span>
          <h1 className="mt-4 text-[2.4rem] font-bold leading-tight sm:text-[3.4rem]">
            Getting started with <span className="squiggle">which product?</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">
            The old site used one “Getting Started” topic for all three products. Pick the product
            you are setting up:
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {options.map((cat) => {
              const product = getProduct(cat.productSlug);
              if (!product) return null;
              return (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="card card-interactive group flex flex-col p-6"
                >
                  <span className={cn('mb-4 grid h-16 w-20 place-items-center rounded-2xl border-2 border-ink p-1.5', ACCENT_BG[product.accent])}>
                    <ProductGlyph glyph={product.glyph} accent={product.accent} className="h-12 w-auto" />
                  </span>
                  <span className="font-serif text-2xl font-bold group-hover:text-accent">
                    {product.name}
                  </span>
                  <span className="mt-1 text-ink-soft">{cat.description}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-blue-deep">
                    Open topic <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const category = getCategory(slug);
  if (!category) notFound();

  const product = getProduct(category.productSlug);
  if (!product) notFound();

  const guides = getArticleItemsByCategory(category.slug);
  const siblingTopics = categoriesForProduct(product.slug).filter((c) => c.slug !== category.slug);
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <div>
      {/* Product-tinted header */}
      <section className={cn('relative overflow-hidden border-b-[3px] border-ink', ACCENT_BG[product.accent])}>
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 top-6 select-none font-serif text-[9rem] font-bold leading-none text-ink/[0.06] sm:text-[15rem]"
        >
          {category.name}
        </div>
        <div className="container-x relative py-9 sm:py-14">
          <Breadcrumbs
            items={[
              { label: 'Topics', href: '/categories' },
              { label: product.name, href: `/products/${product.slug}` },
              { label: category.name },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className={cn('inline-flex items-center gap-2 rounded-full border-2 border-ink px-3.5 py-1 text-sm font-bold shadow-hard-sm', ACCENT_TAG[product.accent])}>
                  <Icon name={product.glyph === 'pos' ? 'store' : product.glyph === 'chat' ? 'chat' : 'globe'} className="h-4 w-4" />
                  {product.name}
                </span>
                <span className="rounded-full border-2 border-ink bg-card px-3 py-1 text-sm font-bold">
                  {guides.length} {guides.length === 1 ? 'guide' : 'guides'}
                </span>
              </div>
              <h1 className="mt-5 flex items-start gap-4 text-[2.5rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-[4rem]">
                <span className="mt-2 hidden h-16 w-16 shrink-0 place-items-center rounded-2xl border-[3px] border-ink bg-card p-3.5 shadow-hard sm:grid">
                  <Icon name={category.icon} className="h-9 w-9 text-accent" />
                </span>
                <span>{category.name}</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                {category.description}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href={`/products/${product.slug}`}
                className="btn-base btn-primary-hand text-lg"
              >
                <ProductGlyph glyph={product.glyph} accent={product.accent} className="h-8 w-auto" />
                {product.name} manual
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="section-spacing">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {/* Ordered guide path */}
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-serif text-[1.9rem] font-bold leading-tight sm:text-[2.3rem]">
                The guides in this topic
              </h2>
              <p className="mt-2 text-lg text-ink-soft">
                Work through them in order, or jump straight to what you need.
              </p>
            </Reveal>

            <ol className="relative mt-8 space-y-5 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-[3px] before:rounded-full before:bg-[repeating-linear-gradient(to_bottom,var(--color-ink)_0_8px,transparent_8px_16px)] before:opacity-20">
              {guides.map((guide, i) => (
                <Reveal as="li" key={guide.slug} index={Math.min(i, 6)} className="relative">
                  <Link
                    href={`/articles/${guide.slug}`}
                    className="group flex gap-4 sm:gap-6"
                  >
                    <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink bg-postit font-serif text-2xl font-bold shadow-hard-sm transition-transform group-hover:-rotate-6">
                      {i + 1}
                    </span>
                    <span className="card card-interactive flex-1 p-5 sm:p-6">
                      <span className="flex items-start justify-between gap-4">
                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-[1.35rem] font-bold leading-snug group-hover:text-accent sm:text-[1.6rem]">
                            {guide.title}
                          </span>
                          <span className="mt-2 block text-[1.02rem] leading-relaxed text-ink-soft">
                            {guide.summary}
                          </span>
                          <span className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-soft">
                            <span className="inline-flex items-center gap-1.5 font-bold">
                              <Clock className="h-4 w-4" /> {guide.readingTime} min read
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarDays className="h-4 w-4" /> Updated {formatDate(guide.updatedAt)}
                            </span>
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-card shadow-hard-sm transition-all group-hover:rotate-45 group-hover:bg-accent group-hover:text-white"
                        >
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ol>

            {guides.length === 0 && (
              <div className="mt-8 rounded-[24px] border-[3px] border-dashed border-ink/35 bg-card p-12 text-center">
                <p className="font-serif text-2xl font-bold">No guides in this topic yet</p>
                <p className="mt-2 text-ink-soft">Ask us and we’ll write one.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className={cn('grid h-14 w-18 shrink-0 place-items-center rounded-2xl border-2 border-ink p-1.5', ACCENT_BG[product.accent])}>
                    <ProductGlyph glyph={product.glyph} accent={product.accent} className="h-10 w-auto" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                      Part of
                    </div>
                    <h2 className="font-serif text-2xl font-bold leading-tight">{product.name}</h2>
                    <p className="text-sm text-ink-soft">{product.tagline}</p>
                  </div>
                </div>
                <Link
                  href={`/products/${product.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-[1.02rem] font-bold text-blue-deep hover:underline"
                >
                  Open the full manual <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="card p-6">
                <h2 className="mb-3 font-serif text-xl font-bold">More {product.name} topics</h2>
                <ul className="space-y-1">
                  {siblingTopics.map((topic) => (
                    <li key={topic.slug}>
                      <Link
                        href={`/categories/${topic.slug}`}
                        className="group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-cream"
                      >
                        <Icon name={topic.icon} className="h-4.5 w-4.5 shrink-0 text-accent" />
                        <span className="flex-1 font-bold leading-tight group-hover:text-accent">
                          {topic.name}
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border-[3px] border-ink bg-postit p-6 shadow-hard-sm">
                <h2 className="font-serif text-xl font-bold">Browse other manuals</h2>
                <div className="mt-4 space-y-2">
                  {otherProducts.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="flex items-center justify-between gap-3 rounded-xl border-2 border-ink bg-card px-3.5 py-2.5 font-bold shadow-hard-sm transition-all hover:-translate-y-0.5"
                    >
                      <span>{p.name}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
                <Link href="/categories" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-blue-deep hover:underline">
                  All topics <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
