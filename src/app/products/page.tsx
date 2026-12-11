import { db } from '@/lib/db';
import { products, articles } from '@/db/schema';
import { eq, sql } from 'drizzle-orm';
import { ProductCards } from '@/components/home/product-cards';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Browse Products',
  description: 'Browse OMIX products: Aide, Bro, and OMIX Websites. Find documentation, guides, and support for each product.',
  keywords: ['OMIX products', 'Aide', 'Bro', 'OMIX Websites', 'product documentation'],
  openGraph: {
    title: 'Browse Products | OMIX Help',
    description: 'Find documentation, guides, and support for OMIX products: Aide, Bro, and OMIX Websites.',
    url: 'https://help.omixsystems.store/products',
  },
};

export default async function ProductsPage() {
  try {
    const productData = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        description: products.description,
        iconUrl: products.iconUrl,
        articleCount: sql<number>`(SELECT COUNT(*) FROM articles WHERE product_id = ${products.id} AND status = 'published')::int`,
      })
      .from(products)
      .where(eq(products.status, 'published'))
      .orderBy(products.displayOrder);

    const productsList = productData.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description || '',
      iconUrl: p.iconUrl,
      articleCount: p.articleCount,
    }));

    return (
      <div className="pt-12 sm:pt-16 pb-4">
        <div className="container-homepage mb-8 sm:mb-10">
          <h1 className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            Browse Products
          </h1>
          <p className="text-base text-text-muted leading-[1.6]">
            Explore documentation and guides for all OMIX products.
          </p>
        </div>
        <ProductCards products={productsList} />
      </div>
    );
  } catch (error) {
    console.error('Failed to load products:', error);
    return (
      <div className="pt-12 sm:pt-16 pb-4">
        <div className="container-homepage mb-8 sm:mb-10">
          <h1 className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] leading-[1.1] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            Browse Products
          </h1>
          <p className="text-base text-text-muted leading-[1.6]">
            Explore documentation and guides for all OMIX products.
          </p>
        </div>
        <ProductCards products={[]} />
      </div>
    );
  }
}