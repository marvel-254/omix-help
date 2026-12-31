import { db } from '@/lib/db';
import { categories, articles, products } from '@/db/schema';
import { eq, desc, sql, and } from 'drizzle-orm';
import { PopularArticles } from '@/components/home/popular-articles';
import { ContactCTA } from '@/components/home/contact-cta';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ProductArticle } from '@/lib/types';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  return {
    title: `Category: ${slug}`,
    description: `Articles in category ${slug}`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  try {
    const categoryData = await db
      .select({
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
        description: categories.description,
        productId: categories.productId,
        productName: products.name,
        productSlug: products.slug,
      })
      .from(categories)
      .leftJoin(products, eq(categories.productId, products.id))
      .where(eq(categories.slug, slug))
      .limit(1);

    if (categoryData.length === 0) {
      notFound();
    }

    const category = categoryData[0];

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
      .where(and(eq(articles.categoryId, category.id), eq(articles.status, 'published')))
      .orderBy(desc(articles.publishedAt))
      .limit(20);

    const formattedArticles = articlesData.map((a) => ({
      ...a,
      viewCount: Number(a.viewCount),
      product: a.product?.name ? { name: a.product.name, slug: a.product.slug } : { name: 'Unknown', slug: 'unknown' },
      category: a.category?.name ? { name: a.category.name, slug: a.category.slug } : null,
    }));

    return (
      <div className="pt-12 sm:pt-16 pb-4 section-spacing">
        <div className="container-homepage mb-12">
          <div className="flex flex-col md:flex-row md:items-center gap-8 mb-10 reveal">
            <div>
              <nav className="flex items-center gap-2 text-base text-foreground mb-4" aria-label="Breadcrumb">
                <Link href="/categories" className="hover:text-accent transition-colors text-foreground wobbly-md border-2 border-transparent hover:border-accent px-3 py-1">Categories</Link>
                <span className="text-foreground" aria-hidden="true">/</span>
                <span className="font-serif font-bold text-foreground">{category.name}</span>
              </nav>
              <h1 className="text-[44px] sm:text-[56px] font-serif font-bold tracking-[-0.04em] leading-[1.1] text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                {category.name}
              </h1>
              {category.description && <p className="text-base text-foreground leading-[1.6] max-w-[50ch] mt-3">{category.description}</p>}
            </div>
            {category.productId && (
              <Link
                href={`/products/${category.productSlug}`}
                className="text-base font-sans font-bold text-foreground hover:text-accent transition-colors flex items-center gap-1 self-start md:self-center"
              >
                View product: {category.productName}
              </Link>
            )}
          </div>
        </div>

        <section className="section-spacing" aria-labelledby="articles-heading">
          <div className="container-homepage">
            <div className="eyebrow mb-4">Articles in {category.name}</div>
            <h2 id="articles-heading" className="text-[32px] sm:text-[40px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mb-10 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
              Articles in {category.name}
            </h2>
            <PopularArticles articles={formattedArticles} />
          </div>
        </section>

        <div className="mt-20 reveal">
          <ContactCTA />
        </div>
      </div>
    );
  } catch (error) {
    console.error('Failed to load category:', error);
    notFound();
  }
}
