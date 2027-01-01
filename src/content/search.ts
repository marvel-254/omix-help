// Pure, dependency-free search over the content catalog.
// Used by the /search page (server) and the JSON search APIs.

import { ARTICLES } from './articles';
import { CATEGORIES, CATEGORY_MAP } from './categories';
import { PRODUCTS, PRODUCT_MAP } from './products';
import type { Article } from './types';

export interface ArticleSearchResult {
  id: string;
  title: string;
  slug: string;
  summary: string;
  product: { name: string; slug: string };
  category: { name: string; slug: string } | null;
  readingTime: number;
  updatedAt: string;
}

export interface SearchFilters {
  product?: string;
  category?: string;
}

function tokens(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .map((t) => t.trim())
    .filter((t) => t.length > 1);
}

function articleHaystack(a: Article) {
  const product = PRODUCT_MAP[a.productSlug];
  const category = CATEGORY_MAP[a.categorySlug];
  return {
    title: a.title.toLowerCase(),
    summary: (a.summary || '').toLowerCase(),
    keywords: (a.keywords || []).join(' ').toLowerCase(),
    product: product?.name.toLowerCase() ?? '',
    category: category?.name.toLowerCase() ?? '',
  };
}

function scoreArticle(a: Article, terms: string[]): number {
  if (terms.length === 0) return 1;
  const h = articleHaystack(a);
  let score = 0;
  for (const term of terms) {
    if (h.title.includes(term)) score += h.title.startsWith(term) ? 8 : 5;
    if (h.keywords.includes(term)) score += 3;
    if (h.summary.includes(term)) score += 2;
    if (h.category.includes(term)) score += 2;
    if (h.product.includes(term)) score += 1;
  }
  return score;
}

export function toSearchResult(a: Article): ArticleSearchResult {
  const product = PRODUCT_MAP[a.productSlug];
  const category = CATEGORY_MAP[a.categorySlug];
  return {
    id: a.slug,
    title: a.title,
    slug: a.slug,
    summary: a.summary,
    product: { name: product?.name ?? 'OMIX', slug: a.productSlug },
    category: category ? { name: category.name, slug: category.slug } : null,
    readingTime: a.readingTime,
    updatedAt: a.updatedAt,
  };
}

export function searchArticles(query = '', filters: SearchFilters = {}): ArticleSearchResult[] {
  const terms = tokens(query);
  const q = query.trim().toLowerCase();

  const filtered = ARTICLES.filter((a) => {
    if (filters.product && a.productSlug !== filters.product) return false;
    if (filters.category && a.categorySlug !== filters.category) return false;
    if (terms.length === 0) return true;
    const h = articleHaystack(a);
    const blob = `${h.title} ${h.summary} ${h.keywords} ${h.product} ${h.category}`;
    // Every token must appear somewhere (AND across tokens).
    return terms.every((t) => blob.includes(t));
  });

  return filtered
    .map((a) => ({ a, score: scoreArticle(a, terms) }))
    .sort((x, y) => {
      // Exact phrase match first.
      if (q && x.a.title.toLowerCase().includes(q) !== y.a.title.toLowerCase().includes(q)) {
        return x.a.title.toLowerCase().includes(q) ? -1 : 1;
      }
      if (y.score !== x.score) return y.score - x.score;
      return +new Date(y.a.updatedAt) - +new Date(x.a.updatedAt);
    })
    .map(({ a }) => toSearchResult(a));
}

export interface Suggestion {
  id: string;
  title: string;
  type: 'article' | 'product' | 'category';
  slug: string;
  href: string;
  subtitle?: string;
}

export function getSuggestions(query: string, limit = 8): Suggestion[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const terms = tokens(q);

  const articleSuggestions: Suggestion[] = ARTICLES.map((a) => ({
    a,
    score: scoreArticle(a, terms),
  }))
    .filter(({ a, score }) => score > 0 || a.title.toLowerCase().includes(q))
    .sort((x, y) => y.score - x.score)
    .slice(0, 5)
    .map(({ a }) => ({
      id: a.slug,
      title: a.title,
      type: 'article' as const,
      slug: a.slug,
      href: `/articles/${a.slug}`,
      subtitle: PRODUCT_MAP[a.productSlug]?.name,
    }));

  const productSuggestions: Suggestion[] = PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q),
  )
    .slice(0, 3)
    .map((p) => ({
      id: p.slug,
      title: p.name,
      type: 'product' as const,
      slug: p.slug,
      href: `/products/${p.slug}`,
      subtitle: 'Product',
    }));

  const categorySuggestions: Suggestion[] = CATEGORIES.filter(
    (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
  )
    .slice(0, 3)
    .map((c) => ({
      id: c.slug,
      title: c.name,
      type: 'category' as const,
      slug: c.slug,
      href: `/categories/${c.slug}`,
      subtitle: PRODUCT_MAP[c.productSlug]?.name,
    }));

  return [...articleSuggestions, ...productSuggestions, ...categorySuggestions].slice(0, limit);
}
