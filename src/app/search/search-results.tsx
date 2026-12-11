'use client';

import * as React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Search, X, ArrowRight, Loader2, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';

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
  const [showFilters, setShowFilters] = React.useState(false);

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
    <div className="py-12 sm:py-16">
      <div className="container-homepage">
        <form onSubmit={handleSearch} className="mb-10">
          <div className="relative max-w-3xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              placeholder="Search articles, guides, and documentation..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 pr-14 h-14 text-lg bg-surface-primary border-border shadow-sm"
              aria-label="Search help articles"
              autoComplete="off"
            />
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 text-muted-foreground hover:text-foreground"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 bg-accent-primary hover:bg-accent-primary/90" aria-label="Search">
              <Search className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </form>

        {hasActiveFilters && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <span className="text-sm text-muted-foreground">Filters:</span>
            {selectedProduct && (
              <Badge variant="secondary" className="gap-1">
                <span>Product: {products.find(p => p.id === selectedProduct)?.name}</span>
                <button onClick={() => handleFilterChange('product', null)} aria-label="Remove product filter">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {selectedCategory && (
              <Badge variant="secondary" className="gap-1">
                <span>Category: {categories.find(c => c.id === selectedCategory)?.name}</span>
                <button onClick={() => handleFilterChange('category', null)} aria-label="Remove category filter">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear all
            </Button>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-sm">Products</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() => setShowFilters(!showFilters)}
                    aria-expanded={showFilters}
                  >
                    {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
                <div className={showFilters ? 'block' : 'hidden'}>
                  <label htmlFor="product-filter" className="sr-only">Filter by product</label>
                  <select
                    id="product-filter"
                    value={selectedProduct || ''}
                    onChange={(e) => handleFilterChange('product', e.target.value || null)}
                    className="w-full border border-border rounded-[var(--radius-input)] px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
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
                  <h3 className="font-semibold text-sm">Categories</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() => setShowFilters(!showFilters)}
                    aria-expanded={showFilters}
                  >
                    {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
                <div className={showFilters ? 'block' : 'hidden'}>
                  <label htmlFor="category-filter" className="sr-only">Filter by category</label>
                  <select
                    id="category-filter"
                    value={selectedCategory || ''}
                    onChange={(e) => handleFilterChange('category', e.target.value || null)}
                    className="w-full border border-border rounded-[var(--radius-input)] px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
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
                <Loader2 className="h-8 w-8 animate-spin text-accent-primary" aria-hidden="true" />
                <span className="sr-only">Searching...</span>
              </div>
            )}

            {!isLoading && results.length === 0 && (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" aria-hidden="true" />
                <h3 className="text-lg font-medium text-foreground mb-2">No results found</h3>
                <p className="text-secondary mb-6">
                  {query
                    ? `We couldn't find any articles matching "${query}"`
                    : 'Enter a search term to find articles'}
                </p>
                {query && (
                  <p className="text-sm text-muted-foreground">
                    Try different keywords or <button onClick={() => setQuery('')} className="text-accent-primary hover:underline">clear your search</button>.
                  </p>
                )}
              </div>
            )}

            {!isLoading && results.length > 0 && (
              <div className="space-y-4">
                <p className="text-sm text-secondary">
                  Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
                </p>
                {results.map((article) => (
                  <Link key={article.id} href={`/articles/${article.slug}`} className="group">
                    <Card className="transition-shadow hover:shadow-md group-hover:border-accent-primary/50">
                      <CardContent className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <Badge variant="secondary" className="text-xs">
                            {article.product.name}
                          </Badge>
                          {article.category && (
                            <Badge variant="outline" className="text-xs">
                              {article.category.name}
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-semibold text-lg text-foreground group-hover:text-accent-primary transition-colors line-clamp-2 mb-2">
                          {article.title}
                        </h3>
                        {article.summary && (
                          <p className="text-sm text-secondary line-clamp-2 mb-4">
                            {article.summary}
                          </p>
                        )}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <svg className="h-3 w-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm6.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                              </svg>
                              {article.readingTime} min read
                            </span>
                            <span className="flex items-center gap-1">
                              <svg className="h-3 w-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                <path d="M1.679 7.932a.5.5 0 0 1 .552-.101l5.203 2.081a.5.5 0 0 1 .29.438v3.248a.5.5 0 1 1-1 0V9.82l-4.803-1.921a.5.5 0 0 1-.24-.53Zm.268-.378a2 2 0 0 1 .486-.837L8.503 3.143A2 2 0 1 1 10.287 4.7l-5.606 2.242A2 2 0 0 1 1.947 6.554Zm10.195-.363a2 2 0 1 1 2 0 .5.5 0 0 1-2 0Zm-1.912 1.842a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0Z" />
                              </svg>
                              {article.viewCount.toLocaleString()} views
                            </span>
                          </div>
                          <span className="text-sm font-medium text-accent-primary group-hover:underline flex items-center gap-1">
                            Read article
                            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}