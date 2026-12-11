import { Metadata } from 'next';
import { db } from '@/lib/db';
import { products, categories } from '@/db/schema';
import { eq, asc } from 'drizzle-orm';
import { SearchResults } from './search-results';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search OMIX Help articles, guides, and documentation across all products.',
  keywords: ['search', 'help articles', 'documentation', 'guides', 'OMIX'],
  openGraph: {
    title: 'Search | OMIX Help',
    description: 'Search OMIX Help articles, guides, and documentation.',
    url: 'https://help.omixsystems.store/search',
  },
};

export default async function SearchPage() {
  let initialProducts: { id: string; name: string; slug: string }[] = [];
  let initialCategories: { id: string; name: string; slug: string }[] = [];

  try {
    const productData = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
      })
      .from(products)
      .where(eq(products.status, 'published'))
      .orderBy(asc(products.displayOrder));

    initialProducts = productData.map((p) => ({ id: p.id, name: p.name, slug: p.slug }));

    const categoryData = await db
      .select({
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
      })
      .from(categories)
      .orderBy(asc(categories.displayOrder));

    initialCategories = categoryData.map((c) => ({ id: c.id, name: c.name, slug: c.slug }));
  } catch {
    // Fall back to empty filter lists if the database is unreachable.
  }

  return (
    <SearchResults
      initialQuery=""
      initialResults={[]}
      initialProducts={initialProducts}
      initialCategories={initialCategories}
    />
  );
}