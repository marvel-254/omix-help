// =============================================================
// Content repository — the single read layer for the help center.
// Content is authored in ./content as typed data (content-as-code),
// which keeps every route statically renderable and reliable.
// The legacy Postgres schema + /api/support + /api/health remain in
// the repo for optional ticket storage and operations.
// =============================================================

import type { Article, Category, Product } from './types';
import { ARTICLES } from './articles';
import { CATEGORIES, CATEGORY_MAP, categoriesForProduct, getCategory } from './categories';
import { PRODUCTS, PRODUCT_MAP, getProduct } from './products';

export * from './types';
export { SITE, NAV_LINKS, SUPPORT_CHANNELS, SOCIAL_LINKS, POPULAR_SEARCHES, JOURNEYS, FAQS, HOME_STATS } from './site';
export { PRODUCTS, PRODUCT_MAP, getProduct } from './products';
export { CATEGORIES, CATEGORY_MAP, categoriesForProduct, getCategory } from './categories';
export { ARTICLES } from './articles';

export type ArticleListItem = Omit<Article, 'body'>;

export interface ArticleView extends Article {
  product: Product;
  category: Category;
}

function toListItem(a: Article): ArticleListItem {
  const { body: _body, ...meta } = a;
  return meta;
}

/** All article metadata, newest first. */
export function getAllArticleItems(): ArticleListItem[] {
  return ARTICLES.map(toListItem).sort(
    (a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt),
  );
}

export function getArticleBySlug(slug: string): ArticleView | undefined {
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return undefined;
  const product = PRODUCT_MAP[article.productSlug];
  const category = CATEGORY_MAP[article.categorySlug];
  if (!product || !category) return undefined;
  return { ...article, product, category };
}

export function getArticleItemsByCategory(categorySlug: string): ArticleListItem[] {
  return ARTICLES.filter((a) => a.categorySlug === categorySlug)
    .sort((a, b) => a.order - b.order || +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .map(toListItem);
}

export function getArticleItemsByProduct(productSlug: string): ArticleListItem[] {
  return ARTICLES.filter((a) => a.productSlug === productSlug)
    .sort((a, b) => {
      const ca = CATEGORY_MAP[a.categorySlug]?.order ?? 99;
      const cb = CATEGORY_MAP[b.categorySlug]?.order ?? 99;
      return ca - cb || a.order - b.order;
    })
    .map(toListItem);
}

export function getFeaturedArticles(limit = 3): ArticleListItem[] {
  const featured = ARTICLES.filter((a) => a.featured);
  const pool = featured.length > 0 ? featured : ARTICLES;
  return pool
    .slice()
    .sort((a, b) => a.order - b.order)
    .slice(0, limit)
    .map(toListItem);
}

export function getLatestArticles(limit = 5): ArticleListItem[] {
  return ARTICLES.slice()
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, limit)
    .map(toListItem);
}

/** Curated "start here" ordering: featured first, then by category/order. */
export function getRecommendedArticles(limit = 6): ArticleListItem[] {
  return ARTICLES.slice()
    .sort((a, b) => {
      if (!!a.featured !== !!b.featured) return a.featured ? -1 : 1;
      const ca = CATEGORY_MAP[a.categorySlug]?.order ?? 99;
      const cb = CATEGORY_MAP[b.categorySlug]?.order ?? 99;
      return ca - cb || a.order - b.order;
    })
    .slice(0, limit)
    .map(toListItem);
}

export function getAdjacentArticles(slug: string): {
  previous?: ArticleListItem;
  next?: ArticleListItem;
} {
  const current = ARTICLES.find((a) => a.slug === slug);
  if (!current) return {};
  const siblings = ARTICLES.filter((a) => a.categorySlug === current.categorySlug).sort(
    (a, b) => a.order - b.order,
  );
  const index = siblings.findIndex((a) => a.slug === slug);
  return {
    previous: index > 0 ? toListItem(siblings[index - 1]) : undefined,
    next: index >= 0 && index < siblings.length - 1 ? toListItem(siblings[index + 1]) : undefined,
  };
}

export function getRelatedArticles(slug: string, limit = 4): ArticleListItem[] {
  const current = ARTICLES.find((a) => a.slug === slug);
  if (!current) return [];
  return ARTICLES.filter(
    (a) =>
      a.slug !== slug &&
      (a.categorySlug === current.categorySlug || a.productSlug === current.productSlug),
  )
    .sort((a, b) => {
      const score = (x: Article) =>
        (x.categorySlug === current.categorySlug ? 2 : 0) +
        (x.productSlug === current.productSlug ? 1 : 0);
      return score(b) - score(a) || a.order - b.order;
    })
    .slice(0, limit)
    .map(toListItem);
}

export interface CategoryWithCount extends Category {
  articleCount: number;
}

export function getCategoriesWithCounts(productSlug?: string): CategoryWithCount[] {
  return CATEGORIES.filter((c) => !productSlug || c.productSlug === productSlug)
    .sort((a, b) => {
      if (a.productSlug !== b.productSlug) {
        const pa = PRODUCT_MAP[a.productSlug] ? PRODUCTS.findIndex((p) => p.slug === a.productSlug) : 99;
        const pb = PRODUCT_MAP[b.productSlug] ? PRODUCTS.findIndex((p) => p.slug === b.productSlug) : 99;
        return pa - pb;
      }
      return a.order - b.order;
    })
    .map((c) => ({
      ...c,
      articleCount: ARTICLES.filter((a) => a.categorySlug === c.slug).length,
    }));
}

export function getProductWithCounts(slug: string) {
  const product = getProduct(slug);
  if (!product) return undefined;
  const categories = categoriesForProduct(slug).map((c) => ({
    ...c,
    articleCount: ARTICLES.filter((a) => a.categorySlug === c.slug).length,
  }));
  const articleCount = ARTICLES.filter((a) => a.productSlug === slug).length;
  return { ...product, categories, articleCount };
}

export function getHomeStats() {
  return {
    products: PRODUCTS.length,
    articles: ARTICLES.length,
    categories: CATEGORIES.length,
  };
}
