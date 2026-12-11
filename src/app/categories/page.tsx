import { db } from '@/lib/db';
import { categories, articles, products } from '@/db/schema';
import { eq, sql } from 'drizzle-orm';
import { CategoryCards } from '@/components/home/category-cards';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Browse Categories',
  description: 'Browse help categories: Getting Started, Account & Security, Features & Usage, Billing, Integrations, Troubleshooting, Privacy & Data, FAQ.',
  keywords: ['categories', 'help topics', 'getting started', 'account security', 'billing', 'troubleshooting'],
  openGraph: {
    title: 'Browse Categories | OMIX Help',
    description: 'Explore help categories across all OMIX products.',
    url: 'https://help.omixsystems.store/categories',
  },
};

export default async function CategoriesPage() {
  try {
    const categoryData = await db
      .select({
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
        description: categories.description,
        articleCount: sql<number>`(SELECT COUNT(*) FROM articles WHERE category_id = ${categories.id} AND status = 'published')::int`,
      })
      .from(categories)
      .orderBy(categories.displayOrder);

    const categoriesList = categoryData.map((c) => ({
      ...c,
      articleCount: Number(c.articleCount),
    }));

    return (
      <div className="pt-12 sm:pt-16 pb-4">
        <div className="container-homepage mb-8 sm:mb-10">
          <h1 className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            Browse Categories
          </h1>
          <p className="text-base text-text-muted leading-[1.6]">
            Find help articles organized by topic across all OMIX products.
          </p>
        </div>
        <CategoryCards categories={categoriesList} />
      </div>
    );
  } catch (error) {
    console.error('Failed to load categories:', error);
    return (
      <div className="pt-12 sm:pt-16 pb-4">
        <div className="container-homepage mb-8 sm:mb-10">
          <h1 className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            Browse Categories
          </h1>
          <p className="text-base text-text-muted leading-[1.6]">
            Find help articles organized by topic across all OMIX products.
          </p>
        </div>
        <CategoryCards categories={[]} />
      </div>
    );
  }
}