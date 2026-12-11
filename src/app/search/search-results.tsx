'use client';

import * as React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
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
        <form onSubmit={handleSearch} className="mb-12">
          <div className="relative max-w-3xl mx-auto">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 ${iconSize.md} text-text-muted`} aria-hidden="true" />
            <Input
              type="search"
              placeholder="Search articles, guides, and documentation..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 pr-14 h-14 text-base bg-surface border-border"
              aria-label="Search help articles"
              autoComplete="off"
            />
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 text-text-muted hover:text-foreground"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X className={iconSize.sm} />
              </Button>
            )}
            <Button type="submit" variant="primary" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10" aria-label="Search">
              <Search className={iconSize.md} aria-hidden="true" />
            </Button>
          </div>
        </form>

        {hasActiveFilters && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <span className="text-sm text-text-muted">Filters:</span>
            {selectedProduct && (
              <Badge variant="secondary" className="gap-1.5">
                <span>Product: {products.find(p => p.id === selectedProduct)?.name}</span>
                <button onClick={() => handleFilterChange('product', null)} aria-label="Remove product filter">
                  <X className={iconSize.xs} />
                </button>
              </Badge>
            )}
            {selectedCategory && (
              <Badge variant="secondary" className="gap-1.5">
                <span>Category: {categories.find(c => c.id === selectedCategory)?.name}</span>
                <button onClick={() => handleFilterChange('category', null)} aria-label="Remove category filter">
                  <X className={iconSize.xs} />
                </button>
              </Badge>
            )}
            <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={clearFilters}>
              Clear all
            </Button>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-medium uppercase tracking-[0.05em] text-text-muted">Products</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-text-muted hover:text-foreground"
                    onClick={() => setShowFilters(!showFilters)}
                    aria-expanded={showFilters}
                  >
                    {showFilters ? <ChevronUp className={iconSize.sm} /> : <ChevronDown className={iconSize.sm} />}
                  </Button>
                </div>
                <div className={showFilters ? 'block' : 'hidden'}>
                  <label htmlFor="product-filter" className="sr-only">Filter by product</label>
                  <select
                    id="product-filter"
                    value={selectedProduct || ''}
                    onChange={(e) => handleFilterChange('product', e.target.value || null)}
                    className="w-full border border-border rounded-[var(--radius-input)] px-3 py-2.5 text-sm bg-surface focus:outline-none focus:border-foreground focus:ring-0"
                  >
                    <option value="">All Products</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-medium uppercase tracking-[0.05em] text-text-muted">Categories</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-text-muted hover:text-foreground"
                    onClick={() => setShowFilters(!showFilters)}
                    aria-expanded={showFilters}
                  >
                    {showFilters ? <ChevronUp className={iconSize.sm} /> : <ChevronDown className={iconSize.sm} />}
                  </Button>
                </div>
                <div className={showFilters ? 'block' : 'hidden'}>
                  <label htmlFor="category-filter" className="sr-only">Filter by category</label>
                  <select
                    id="category-filter"
                    value={selectedCategory || ''}
                    onChange={(e) => handleFilterChange('category', e.target.value || null)}
                    className="w-full border border-border rounded-[var(--radius-input)] px-3 py-2.5 text-sm bg-surface focus:outline-none focus:border-foreground focus:ring-0"
                  >
                    <option value="">All Categories</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <Loader2 className={`${iconSize['2xl']} animate-spin text-text-muted`} aria-hidden="true" />
                <span className="sr-only">Searching...</span>
              </div>
            )}

            {!isLoading && results.length === 0 && (
              <div className="text-center py-16">
                <Search className={`${iconSize.xl} text-text-muted mx-auto mb-4`} aria-hidden="true" />
                <h3 className="text-[20px] font-medium text-foreground mb-3" style={{ fontFamily: 'var(--font-serif)' }}>
                  No results found
                </h3>
                <p className="text-text-muted mb-6">
                  {query
                    ? `We couldn't find any articles matching "${query}"`
                    : 'Enter a search term to find articles'}
                </p>
                {query && (
                  <p className="text-sm text-text-muted">
                    Try different keywords or <button onClick={() => setQuery('')} className="text-foreground hover:opacity-70 transition-opacity">clear your search</button>.
                  </p>
                )}
              </div>
            )}

            {!isLoading && results.length > 0 && (
              <div>
                <p className="text-sm text-text-muted mb-6">
                  Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
                </p>
                <div className="space-y-3">
                  {results.map((article, index) => (
                    <Link key={article.id} href={`/articles/${article.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
                      <Card className="border border-border rounded-[var(--radius-card)] bg-surface transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-border-strong group-hover:border-foreground/10">
                        <CardContent className="p-5 sm:p-6">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <Badge variant="secondary" className="text-xs">
                              {article.product.name}
                            </Badge>
                            {article.category && (
                              <Badge variant="secondary" className="text-xs">
                                {article.category.name}
                              </Badge>
                            )}
                          </div>
                          <h3 className="font-medium text-lg text-foreground group-hover:text-foreground/70 transition-colors line-clamp-2 mb-2">
                            {article.title}
                          </h3>
                          {article.summary && (
                            <p className="text-sm text-text-muted line-clamp-2 mb-4">
                              {article.summary}
                            </p>
                          )}
                          <div className="flex items-center justify-between text-xs text-text-muted">
                            <div className="flex items-center gap-4">
                              <span className="flex items-center gap-1">
                                <Clock className={iconSize.sm} aria-hidden="true" />
                                {article.readingTime} min read
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className={iconSize.sm} aria-hidden="true" />
                                {article.viewCount.toLocaleString()} views
                              </span>
                            </div>
                            <span className="text-sm font-medium text-foreground group-hover:opacity-70 transition-opacity flex items-center gap-1">
                              Read article
                              <ArrowRight className={`${iconSize.sm} transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
                            </span>
                          </div>
                        </CardContent>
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