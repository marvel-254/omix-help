'use client';

import * as React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Search, X, ArrowRight, Loader2, Filter, ChevronDown, ChevronUp, Clock, Eye } from 'lucide-react';
import Link from 'next/link';
import { iconSize } from '@/lib/icons';

interface ArticleResult {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  product: { name: string; slug: string };
  category: { name: string; slug: string } | null;
  readingTime: number;
  viewCount: number;
  publishedAt: string;
}

interface SearchResultsProps {
  initialQuery: string;
  initialResults: ArticleResult[];
  initialProducts: { id: string; name: string; slug: string }[];
  initialCategories: { id: string; name: string; slug: string }[];
}

export function SearchResults({ initialQuery, initialResults, initialProducts, initialCategories }: SearchResultsProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = React.useState(initialQuery);
  const [results, setResults] = React.useState<ArticleResult[]>(initialResults);
  const [products, setProducts] = React.useState(initialProducts);
  const [categories, setCategories] = React.useState(initialCategories);
  const [selectedProduct, setSelectedProduct] = React.useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [showFilters, setShowFilters] = React.useState(true);

  const debouncedSearch = React.useMemo(
    () => {
      let timeoutId: NodeJS.Timeout;
      return (searchQuery: string, productId?: string | null, categoryId?: string | null) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
          setIsLoading(true);
          try {
            const params = new URLSearchParams({ q: searchQuery });
            if (productId) params.set('product', productId);
            if (categoryId) params.set('category', categoryId);

            const response = await fetch(`/api/search?${params.toString()}`);
            if (response.ok) {
              const data = await response.json();
              setResults(data.results || []);
            }
          } catch (error) {
            console.error('Search error:', error);
            setResults([]);
          } finally {
            setIsLoading(false);
          }
        }, 300);
      };
    },
    []
  );

  React.useEffect(() => {
    const q = searchParams.get('q') || '';
    const product = searchParams.get('product');
    const category = searchParams.get('category');
    setQuery(q);
    setSelectedProduct(product);
    setSelectedCategory(category);
    debouncedSearch(q, product, category);
  }, [searchParams, debouncedSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedProduct) params.set('product', selectedProduct);
    if (selectedCategory) params.set('category', selectedCategory);
    router.push(`/search?${params.toString()}`);
  };

  const handleFilterChange = (type: 'product' | 'category', value: string | null) => {
    if (type === 'product') {
      setSelectedProduct(value);
    } else {
      setSelectedCategory(value);
    }
  };

  const clearFilters = () => {
    setSelectedProduct(null);
    setSelectedCategory(null);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const hasActiveFilters = selectedProduct || selectedCategory;

  return (
    <div className="section-spacing">
      <div className="container-homepage">
        <div className="text-center mb-12 reveal">
          <div className="eyebrow mb-3">Search</div>
          <h1 className="text-[40px] sm:text-[48px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mb-4 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>Search Help Center</h1>
        </div>
        <form onSubmit={handleSearch} className="mb-12">
          <div className="relative max-w-3xl mx-auto">
            <div className="input-shell relative">
              <div className="relative">
                <Search
                  className={`absolute left-5 top-1/2 -translate-y-1/2 ${iconSize.lg} text-foreground/80`}
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  placeholder="Search articles, guides, and documentation..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-14 pr-16 h-16 text-base focus-visible:outline-none"
                  aria-label="Search help articles"
                  autoComplete="off"
                />
                {query && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-16 top-1/2 -translate-y-1/2 h-10 w-10 text-foreground/80 hover:text-accent transition-colors wobbly-md"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                  >
                    <X className={iconSize.sm} />
                  </Button>
                )}
                <Button type="submit" variant="primary" className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 wobbly-md" aria-label="Search">
                  <Search className={iconSize.md} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </form>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-8 reveal">
            <span className="text-xs font-serif font-bold uppercase tracking-[0.1em] text-foreground/80">Filters:</span>
            {selectedProduct && (
              <span className="badge-hand tag-blue gap-1.5 flex items-center">
                <span>Product: {products.find(p => p.id === selectedProduct)?.name}</span>
                <button onClick={() => handleFilterChange('product', null)} aria-label="Remove product filter" className="ml-1">
                  <X className={iconSize.xs} />
                </button>
              </span>
            )}
            {selectedCategory && (
              <span className="badge-hand tag-green gap-1.5 flex items-center">
                <span>Category: {categories.find(c => c.id === selectedCategory)?.name}</span>
                <button onClick={() => handleFilterChange('category', null)} aria-label="Remove category filter" className="ml-1">
                  <X className={iconSize.xs} />
                </button>
              </span>
            )}
            <Button variant="secondary" size="sm" className="h-8 text-xs" onClick={clearFilters}>
              Clear all
            </Button>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="lg:w-64 flex-shrink-0 reveal">
            <div className="sticky top-24 space-y-8">
              <div className="input-shell">
                <label htmlFor="product-filter" className="sr-only">Filter by product</label>
                <div className="text-xs font-serif font-bold uppercase tracking-[0.1em] text-foreground/80 mb-2">Products</div>
                <select
                  id="product-filter"
                  value={selectedProduct || ''}
                  onChange={(e) => handleFilterChange('product', e.target.value || null)}
                  className="w-full bg-transparent focus-visible:outline-none text-sm appearance-none border-2 border-border wobbly-md p-2 bg-card"
                >
                  <option value="">All Products</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="input-shell">
                <label htmlFor="category-filter" className="sr-only">Filter by category</label>
                <div className="text-xs font-serif font-bold uppercase tracking-[0.1em] text-foreground/80 mb-2">Categories</div>
                <select
                  id="category-filter"
                  value={selectedCategory || ''}
                  onChange={(e) => handleFilterChange('category', e.target.value || null)}
                  className="w-full bg-transparent focus-visible:outline-none text-sm appearance-none border-2 border-border wobbly-md p-2 bg-card"
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-foreground border-t-foreground wobbly-md animate-spin" aria-hidden="true" />
                <span className="sr-only">Searching...</span>
              </div>
            )}

            {!isLoading && results.length === 0 && (
              <div className="text-center py-20 reveal">
                <div className="w-16 h-16 wobbly-md flex items-center justify-center mx-auto mb-6 bg-card border-2 border-border shadow-hard">
                  <Search className={`${iconSize.xl} text-accent`} aria-hidden="true" />
                </div>
                <h3 className="text-[28px] font-serif font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                  No results found
                </h3>
                <p className="text-base text-foreground/80 mb-6 max-w-md mx-auto leading-[1.6]">
                  {query
                    ? `We couldn\'t find any articles matching "${query}"`
                    : 'Enter a search term to find articles'}
                </p>
                {query && (
                  <p className="text-sm text-foreground/80">
                    Try different keywords or <button onClick={() => setQuery('')} className="text-accent hover:text-accent-foreground underline underline-offset-2 decoration-accent decoration-accent/30">clear your search</button>.
                  </p>
                )}
              </div>
            )}

            {!isLoading && results.length > 0 && (
              <div>
                <p className="text-base text-foreground/80 mb-8 reveal">
                  Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map((article, index) => (
                    <Link key={article.id} href={`/articles/${article.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
                      <Card className="h-full group-hover:border-accent hover:shadow-hard hover:rotate-1">
                        <div className="p-5 sm:p-6">
                          <div className="flex flex-wrap items-center gap-2 mb-4">
                            <span className="badge-hand tag-blue text-xs">{article.product.name}</span>
                            {article.category && <span className="badge-hand tag-green text-xs">{article.category.name}</span>}
                          </div>
                          <h3 className="font-serif font-bold text-lg text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-4">
                            {article.title}
                          </h3>
                          {article.summary && (
                            <p className="text-sm text-foreground/80 leading-[1.6] line-clamp-3 mb-6">{article.summary}</p>
                          )}
                          <div className="flex items-center justify-between text-xs text-foreground/80 pt-4 border-t-2 border-border">
                            <div className="flex items-center gap-4">
                              <span className="flex items-center gap-1"><Clock className={iconSize.sm} aria-hidden="true" /> {article.readingTime} min read</span>
                              <span className="flex items-center gap-1"><Eye className={iconSize.sm} aria-hidden="true" /> {article.viewCount.toLocaleString()} views</span>
                            </div>
                            <span className="text-sm font-sans font-bold text-foreground group-hover:text-accent transition-colors flex items-center gap-1.5">Read article <ArrowRight className={`${iconSize.sm} transition-transform group-hover:translate-x-0.5`} aria-hidden="true" /></span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
