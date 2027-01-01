'use client';

import * as React from 'react';
import { Search, X, SlidersHorizontal, SearchX, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ArticleRow, type RowArticle } from './article-row';

export interface BrowserArticle extends RowArticle {
  keywords?: string[];
  productSlug?: string;
  categorySlug?: string;
}

interface ProductOption {
  slug: string;
  name: string;
}
interface CategoryOption {
  slug: string;
  name: string;
  productSlug: string;
}

type SortKey = 'updated' | 'quick' | 'az';

export function ArticleBrowser({
  articles,
  products,
  categories,
  initialQuery = '',
}: {
  articles: BrowserArticle[];
  products: ProductOption[];
  categories: CategoryOption[];
  initialQuery?: string;
}) {
  const [query, setQuery] = React.useState(initialQuery);
  const [product, setProduct] = React.useState<string>('');
  const [category, setCategory] = React.useState<string>('');
  const [sort, setSort] = React.useState<SortKey>('updated');

  const categoryOptions = React.useMemo(
    () => (product ? categories.filter((c) => c.productSlug === product) : categories),
    [categories, product],
  );

  React.useEffect(() => {
    if (category && product) {
      const cat = categories.find((c) => c.slug === category);
      if (cat && cat.productSlug !== product) setCategory('');
    }
  }, [product, category, categories]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    let list = articles.filter((a) => {
      if (product && a.productSlug !== product) return false;
      if (category && a.categorySlug !== category) return false;
      if (terms.length === 0) return true;
      const hay = [a.title, a.summary, a.productName, a.categoryName, ...(a.keywords ?? [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return terms.every((t) => hay.includes(t));
    });

    list = list.slice().sort((a, b) => {
      if (sort === 'quick') return (a.readingTime ?? 99) - (b.readingTime ?? 99);
      if (sort === 'az') return a.title.localeCompare(b.title);
      return +new Date(b.updatedAt ?? 0) - +new Date(a.updatedAt ?? 0);
    });
    return list;
  }, [articles, query, product, category, sort]);

  const hasFilters = query.trim() !== '' || product !== '' || category !== '';
  const reset = () => {
    setQuery('');
    setProduct('');
    setCategory('');
    setSort('updated');
  };

  return (
    <div>
      {/* Control panel */}
      <div className="rounded-[26px] border-[3px] border-ink bg-card p-4 shadow-hard sm:p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-ink" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter guides by title, topic or keyword…"
            aria-label="Filter guides"
            className="h-14 rounded-2xl pl-13 pr-12 text-lg"
            style={{ paddingLeft: '3.25rem' }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear text filter"
              className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border-2 border-ink/20 hover:bg-cream"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-wrap gap-2" role="group" aria-label="Filter by product">
            <FilterChip active={product === ''} onClick={() => setProduct('')}>
              All products
            </FilterChip>
            {products.map((p) => (
              <FilterChip key={p.slug} active={product === p.slug} onClick={() => setProduct(p.slug)}>
                {p.name}
              </FilterChip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm font-bold text-ink-soft">
              <SlidersHorizontal className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort guides"
                className="h-11 w-auto rounded-xl py-0 pl-3 pr-9 text-base font-bold"
              >
                <option value="updated">Recently updated</option>
                <option value="quick">Quickest read</option>
                <option value="az">A → Z</option>
              </select>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by topic"
              className="h-11 w-full max-w-full rounded-xl py-0 pl-3 pr-9 text-base sm:w-auto sm:max-w-[15rem]"
            >
              <option value="">All topics</option>
              {categoryOptions.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Result meta */}
      <div className="mt-6 flex items-center justify-between gap-4 px-1">
        <p className="text-lg text-ink-soft" aria-live="polite">
          <span className="font-serif text-2xl font-bold text-ink">{filtered.length}</span>{' '}
          {filtered.length === 1 ? 'guide' : 'guides'}
          {product && (
            <>
              {' '}in <strong>{products.find((p) => p.slug === product)?.name}</strong>
            </>
          )}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-card px-3.5 py-1.5 text-sm font-bold shadow-hard-sm transition-all hover:translate-y-0.5 hover:shadow-none"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        )}
      </div>

      {/* List */}
      {filtered.length > 0 ? (
        <div className="mt-2 divide-y-2 divide-dashed divide-ink/10">
          {filtered.map((article, i) => (
            <ArticleRow key={article.slug} article={article} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-[26px] border-[3px] border-dashed border-ink/40 bg-card/60 px-6 py-16 text-center">
          <span className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-3xl border-[3px] border-ink bg-cream shadow-hard">
            <SearchX className="h-9 w-9 text-accent" />
          </span>
          <h2 className="font-serif text-3xl font-bold">No guides match those filters</h2>
          <p className="mx-auto mt-2 max-w-md text-lg text-ink-soft">
            Try a different keyword, clear the topic filter, or ask us directly — we answer within
            one business day.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="btn-base btn-primary-hand">
              <RotateCcw className="h-5 w-5" /> Clear filters
            </button>
            <a href="/contact" className="btn-base btn-ink-hand">
              Contact support
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'rounded-full border-2 border-ink px-4 py-1.5 text-base font-bold transition-all',
        active
          ? 'bg-ink text-paper shadow-hard-sm'
          : 'bg-card text-ink hover:-translate-y-0.5 hover:bg-postit hover:shadow-hard-sm',
      )}
    >
      {children}
    </button>
  );
}
