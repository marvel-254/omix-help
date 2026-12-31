import { db } from '@/lib/db';
import { products, articles, categories } from '@/db/schema';
import { eq, desc, sql, and } from 'drizzle-orm';
import { ProductCards } from '@/components/home/product-cards';
import { CategoryCards } from '@/components/home/category-cards';
import { PopularArticles } from '@/components/home/popular-articles';
import { RecentlyUpdated } from '@/components/home/recently-updated';
import { ContactCTA } from '@/components/home/contact-cta';
import { Building2, MessageSquare, Globe } from 'lucide-react';
import Link from 'next/link';
import { iconSize } from '@/lib/icons';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { notFound } from 'next/navigation';
import type { ProductArticle } from '@/lib/types';

const productIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  aide: Building2,
  bro: MessageSquare,
  'omix-websites': Globe,
};

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  return {
    title: `Product: ${slug}`,
    description: `Documentation and guides for ${slug}`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  try {
    const productData = await db
      .select()
      .from(products)
      .where(and(eq(products.slug, slug), eq(products.status, 'published')))
      .limit(1);

    if (productData.length === 0) {
      notFound();
    }

    const product = productData[0];

    const [featuredArticles, categoryData, popularData, recentData] = await Promise.all([
      db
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
        .where(and(eq(articles.productId, product.id), eq(articles.status, 'published'), eq(articles.isFeatured, true)))
        .orderBy(desc(articles.publishedAt))
        .limit(6),

      db
        .select({
          id: categories.id,
          name: categories.name,
          slug: categories.slug,
          description: categories.description,
          articleCount: sql<number>`(SELECT COUNT(*) FROM articles WHERE category_id = ${categories.id} AND status = 'published')::int`,
        })
        .from(categories)
        .where(and(eq(categories.productId, product.id)))
        .orderBy(categories.displayOrder),

      db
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
        .where(and(eq(articles.productId, product.id), eq(articles.status, 'published')))
        .orderBy(desc(articles.publishedAt))
        .limit(6),

      db
        .select({
          id: articles.id,
          title: articles.title,
          slug: articles.slug,
          summary: articles.summary,
          product: { name: products.name, slug: products.slug },
          category: { name: categories.name, slug: categories.slug },
          readingTime: articles.readingTime,
          viewCount: sql<number>`COALESCE((SELECT COUNT(*) FROM article_views WHERE article_id = ${articles.id}), 0)::int`,
          updatedAt: articles.updatedAt,
        })
        .from(articles)
        .leftJoin(categories, eq(articles.categoryId, categories.id))
        .leftJoin(products, eq(articles.productId, products.id))
        .where(and(eq(articles.productId, product.id), eq(articles.status, 'published')))
        .orderBy(desc(articles.updatedAt))
        .limit(6),
    ]);

    const formattedFeatured: ProductArticle[] = featuredArticles.map((a) => ({
      ...a,
      viewCount: Number(a.viewCount),
      product: a.product?.name ? { name: a.product.name, slug: a.product.slug } : { name: 'Unknown', slug: 'unknown' },
      category: a.category?.name ? { name: a.category.name, slug: a.category.slug } : null,
    }));

    const formattedCategories = categoryData.map((c) => ({
      ...c,
      articleCount: Number(c.articleCount),
    }));

    const formattedPopular: ProductArticle[] = popularData.map((a) => ({
      ...a,
      viewCount: Number(a.viewCount),
      product: a.product?.name ? { name: a.product.name, slug: a.product.slug } : { name: 'Unknown', slug: 'unknown' },
      category: a.category?.name ? { name: a.category.name, slug: a.category.slug } : null,
    }));

    const formattedRecent = recentData.map((a) => ({
      ...a,
      viewCount: Number(a.viewCount),
      updatedAt: a.updatedAt,
      product: a.product?.name ? { name: a.product.name, slug: a.product.slug } : { name: 'Unknown', slug: 'unknown' },
      category: a.category?.name ? { name: a.category.name, slug: a.category.slug } : null,
    }));

    const Icon = productIcons[product.slug] || Building2;

    return (
      <div className="pt-12 sm:pt-16 pb-4 section-spacing">
        <div className="container-homepage mb-12">
          <div className="flex flex-col md:flex-row md:items-center gap-8 mb-10 reveal">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 wobbly-md flex items-center justify-center bg-card border-2 border-border shadow-hard">
                <Icon className={`${iconSize.xl} text-foreground`} aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-[44px] sm:text-[56px] font-serif font-bold tracking-[-0.04em] leading-[1.1] text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                  {product.name}
                </h1>
                <p className="text-base text-foreground leading-[1.6] max-w-[45ch] mb-4">
                  {product.description || 'Documentation and guides for this product.'}
                </p>
              </div>
            </div>
            <Link href="/products" className="text-base font-sans font-bold text-foreground hover:text-accent transition-colors flex items-center gap-1 self-start md:self-center">
              ← Back to products
            </Link>
          </div>
        </div>

        {formattedFeatured.length > 0 && (
          <section className="section-spacing" aria-labelledby="featured-heading">
            <div className="container-homepage">
              <div className="eyebrow mb-4">Featured Guides</div>
              <h2 id="featured-heading" className="text-[32px] sm:text-[40px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mb-10 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                Featured Guides
              </h2>
              <PopularArticles articles={formattedFeatured} />
            </div>
          </section>
        )}

        {formattedCategories.length > 0 && (
          <section className="section-spacing" aria-labelledby="cats-heading">
            <div className="container-homepage">
              <div className="eyebrow mb-4">Categories</div>
              <h2 id="cats-heading" className="text-[32px] sm:text-[40px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mb-10 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                Categories
              </h2>
              <CategoryCards categories={formattedCategories} />
            </div>
          </section>
        )}

        {formattedPopular.length > 0 && (
          <section className="section-spacing" aria-labelledby="pop-heading">
            <div className="container-homepage">
              <div className="eyebrow mb-4">Popular Articles</div>
              <h2 id="pop-heading" className="text-[32px] sm:text-[40px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mb-10 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                Popular Articles
              </h2>
              <PopularArticles articles={formattedPopular} />
            </div>
          </section>
        )}

        {formattedRecent.length > 0 && (
          <section className="section-spacing" aria-labelledby="recent-heading">
            <div className="container-homepage">
              <div className="eyebrow mb-4">Recently Updated</div>
              <h2 id="recent-heading" className="text-[32px] sm:text-[40px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mb-10 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                Recently Updated
              </h2>
              <RecentlyUpdated articles={formattedRecent} />
            </div>
          </section>
        )}

        <div className="mt-20 reveal">
          <ContactCTA />
        </div>
      </div>
    );
  } catch (error) {
    console.error('Failed to load product:', error);
    notFound();
  }
}
