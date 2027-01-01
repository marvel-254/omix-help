import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, X, Sparkles, ArrowRight, LifeBuoy } from 'lucide-react';
import { searchArticles } from '@/content/search';
import { PRODUCTS, CATEGORIES, POPULAR_SEARCHES, PRODUCT_MAP, CATEGORY_MAP } from '@/content';
import { ArticleRow } from '@/components/content/article-row';
import { Breadcrumbs } from '@/components/content/breadcrumbs';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search every OMIX Help guide across Aide POS, Bro messenger and OMIX Websites.',
  alternates: { canonical: '/search' },
  robots: { index: false, follow: true },
};

interface PageProps {
  searchParams: Promise<{ q?: string; product?: string; category?: string }>;
}

function buildHref(params: { q?: string; product?: string; category?: string }) {
  const sp = new URLSearchParams();
  if (params.q) sp.set('q', params.q);
  if (params.product) sp.set('product', params.product);
  if (params.category) sp.set('category', params.category);
  const s = sp.toString();
  return s ? `/search?${s}` : '/search';
}

export default async function SearchPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const q = (sp.q ?? '').trim();
  const product = sp.product && PRODUCT_MAP[sp.product] ? sp.product : '';
  const category = sp.category && CATEGORY_MAP[sp.category] ? sp.category : '';

  const results = searchArticles(q, {
    product: product || undefined,
    category: category || undefined,
  });
  const hasQuery = q.length > 0;
  const hasFilters = Boolean(product || category);
  const categoryOptions = CATEGORIES.filter((c) => !product || c.productSlug === product);

  return (
    <div>
      {/* Compact search banner */}
      <section className="ruled border-b-[3px] border-ink bg-cream">
        <div className="container-x py-10 sm:py-14">
          <Breadcrumbs items={[{ label: 'Search' }]} />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <span className="eyebrow">
                <Search className="h-3.5 w-3.5" /> Search the manual
              </span>
              <h1 className="mt-4 text-[2.4rem] font-bold leading-[1.03] tracking-[-0.03em] sm:text-[3.4rem]">
                What are you <span className="marker">trying to do?</span>
              </h1>
            </div>
            <div className="lg:col-span-7">
              <form action="/search" method="get" role="search" className="relative">
                {product && <input type="hidden" name="product" value={product} />}
                {category && <input type="hidden" name="category" value={category} />}
                <label htmlFor="search-q" className="sr-only">
                  Search guides
                </label>
                <input
                  id="search-q"
                  name="q"
                  type="search"
                  defaultValue={q}
                  placeholder="Try “M-Pesa”, “CSV import”, “custom domain”…"
                  autoComplete="off"
                  className="h-16 w-full rounded-2xl border-[3px] border-ink bg-card pl-14 pr-32 text-lg shadow-hard-md placeholder:text-ink-faint focus-visible:outline-none focus-visible:shadow-hard-lg"
                />
                <Search className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-ink-soft" />
                <button
                  type="submit"
                  className="btn-base btn-accent-hand absolute right-3 top-1/2 h-11 -translate-y-1/2 !px-4 text-base"
                >
                  Search
                </button>
              </form>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-ink-soft">Popular:</span>
                {POPULAR_SEARCHES.map((item) => (
                  <Link
                    key={item.q}
                    href={buildHref({ q: item.q })}
                    className="rounded-full border-2 border-ink/25 bg-card px-3 py-1 text-sm font-bold transition-colors hover:border-ink hover:bg-postit"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing-tight">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          {/* Filters rail */}
          <aside className="lg:col-span-3">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-[22px] border-[2.5px] border-ink bg-card p-5 shadow-hard-sm">
                <h2 className="mb-3 font-serif text-lg font-bold">Product</h2>
                <div className="flex flex-wrap gap-2 lg:flex-col lg:items-stretch">
                  <Link
                    href={buildHref({ q, category })}
                    className={`rounded-xl border-2 px-3 py-2 text-[0.95rem] font-bold transition-colors ${
                      !product ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:bg-cream'
                    }`}
                  >
                    All products
                  </Link>
                  {PRODUCTS.map((p) => (
                    <Link
                      key={p.slug}
                      href={buildHref({ q, product: p.slug, category: '' })}
                      className={`rounded-xl border-2 px-3 py-2 text-[0.95rem] font-bold transition-colors ${
                        product === p.slug ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:bg-cream'
                      }`}
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border-[2.5px] border-ink bg-card p-5 shadow-hard-sm">
                <h2 className="mb-3 font-serif text-lg font-bold">Topic</h2>
                <ul className="space-y-1">
                  <li>
                    <Link
                      href={buildHref({ q, product })}
                      className={`block rounded-lg px-2.5 py-1.5 text-[0.95rem] font-bold transition-colors ${
                        !category ? 'bg-cream text-accent' : 'hover:bg-cream'
                      }`}
                    >
                      All topics
                    </Link>
                  </li>
                  {categoryOptions.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={buildHref({ q, product, category: c.slug })}
                        className={`block rounded-lg px-2.5 py-1.5 text-[0.95rem] font-bold transition-colors ${
                          category === c.slug ? 'bg-cream text-accent' : 'hover:bg-cream'
                        }`}
                      >
                        {c.name}
                        <span className="ml-1 text-xs font-normal text-ink-faint">
                          {PRODUCT_MAP[c.productSlug]?.shortName}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[22px] border-[2.5px] border-dashed border-ink/30 bg-cream p-5">
                <LifeBuoy className="mb-2 h-6 w-6 text-accent" />
                <p className="font-serif text-lg font-bold leading-tight">No luck searching?</p>
                <p className="mt-1 text-sm text-ink-soft">
                  Describe the screen you’re stuck on and we’ll point you to the answer.
                </p>
                <Link href="/contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-blue-deep hover:underline">
                  Ask support <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-dashed border-ink/20 pb-4">
              <p className="text-[1.02rem] text-ink-soft" aria-live="polite">
                {hasQuery ? (
                  <>
                    <span className="font-serif text-2xl font-bold text-ink">{results.length}</span>{' '}
                    {results.length === 1 ? 'guide' : 'guides'} matching{' '}
                    <span className="font-bold text-ink">“{q}”</span>
                  </>
                ) : (
                  <>
                    <span className="font-serif text-2xl font-bold text-ink">{results.length}</span>{' '}
                    guides ready to browse
                  </>
                )}
              </p>
              {(hasQuery || hasFilters) && (
                <Link
                  href="/search"
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-card px-3 py-1.5 text-sm font-bold shadow-hard-sm transition-all hover:-translate-y-0.5"
                >
                  <X className="h-3.5 w-3.5" /> Clear search
                </Link>
              )}
            </div>

            {results.length > 0 ? (
              <div className="divide-y-2 divide-dashed divide-ink/10">
                {results.map((r, i) => (
                  <ArticleRow
                    key={r.id}
                    index={i}
                    article={{
                      slug: r.slug,
                      title: r.title,
                      summary: r.summary,
                      readingTime: r.readingTime,
                      updatedAt: r.updatedAt,
                      productName: r.product.name,
                      categoryName: r.category?.name,
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[26px] border-[3px] border-dashed border-ink/35 bg-card px-6 py-14 text-center">
                <span className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-3xl border-[3px] border-ink bg-cream shadow-hard">
                  <Sparkles className="h-9 w-9 text-accent" />
                </span>
                <h2 className="font-serif text-3xl font-bold">Nothing matched that search</h2>
                <p className="mx-auto mt-2 max-w-md text-lg text-ink-soft">
                  Check the spelling, try a shorter phrase, or remove the product/topic filter.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {POPULAR_SEARCHES.map((item) => (
                    <Link
                      key={item.q}
                      href={buildHref({ q: item.q })}
                      className="rounded-full border-2 border-ink bg-card px-3.5 py-1.5 text-sm font-bold shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-postit"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
