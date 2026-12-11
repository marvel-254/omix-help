import { db } from '@/lib/db';
import { articles, products, categories } from '@/db/schema';
import { eq, desc, sql, and } from 'drizzle-orm';
import { PopularArticles } from '@/components/home/popular-articles';
import Link from 'next/link';
import type { ProductArticle } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'All Articles',
  description: 'Browse all OMIX Help articles across Aide, Bro, and OMIX Websites. Find guides, tutorials, and troubleshooting articles.',
  keywords: ['articles', 'guides', 'tutorials', 'documentation', 'OMIX'],
  openGraph: {
    title: 'All Articles | OMIX Help',
    description: 'Browse all help articles across OMIX products.',
    url: 'https://help.omixsystems.store/articles',
  },
};

export default async function ArticlesPage() {
  try {
    const articlesData = await db
      .select({
        id: articles.id,
        title: articles.title,
        slug: articles.slug,
        summary: articles.summary,
        product: { name: products.name, slug: products.slug },
        category: { name: categories.name, slug: categories.slug },
        readingTime: articles.readingTime,
        viewCount: sql<number>`COALESCE((SELECT COUNT(*) FROM article_views WHERE article_id = ${articles.id}), 0)::int`,
        publishedAt: articles.publishedAt,
      })
      .from(articles)
      .leftJoin(categories, eq(articles.categoryId, categories.id))
      .leftJoin(products, eq(articles.productId, products.id))
      .where(eq(articles.status, 'published'))
      .orderBy(desc(articles.publishedAt))
      .limit(50);

    const formattedArticles: ProductArticle[] = articlesData.map((a) => ({
      ...a,
      viewCount: Number(a.viewCount),
      product: a.product?.name ? { name: a.product.name, slug: a.product.slug } : { name: 'Unknown', slug: 'unknown' },
      category: a.category?.name ? { name: a.category.name, slug: a.category.slug } : null,
    }));

    return (
      <div className="pt-12 sm:pt-16 pb-4">
        <div className="container-homepage mb-8 sm:mb-10">
          <h1 className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            All Articles
          </h1>
          <p className="text-base text-text-muted leading-[1.6]">
            Browse all published help articles across OMIX products.
          </p>
        </div>

        <section className="section-spacing" aria-labelledby="articles-heading">
          <div className="container-homepage">
            <h2 id="articles-heading" className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.1] mb-8 sm:mb-10" style={{ fontFamily: 'var(--font-serif)' }}>
              Latest Articles
            </h2>
            <PopularArticles articles={formattedArticles} />
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error('Failed to load articles:', error);
    return (
      <div className="pt-12 sm:pt-16 pb-4">
        <div className="container-homepage mb-8 sm:mb-10">
          <h1 className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            All Articles
          </h1>
          <p className="text-base text-text-muted leading-[1.6]">
            Browse all published help articles across OMIX products.
          </p>
        </div>
        <PopularArticles articles={[]} />
      </div>
    );
  }
}