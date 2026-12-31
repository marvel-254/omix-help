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
      <div className="section-spacing">
        <div className="container-homepage">
          <div className="text-center max-w-3xl mx-auto mb-20 reveal">
            <div className="eyebrow mb-4">Products</div>
            <h1 className="text-[52px] sm:text-[64px] font-serif font-bold tracking-[-0.04em] leading-[1.05] mb-6 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
              Browse Products
            </h1>
            <p className="text-lg text-foreground leading-[1.7] text-pretty">
              Explore documentation and guides for all OMIX products.
            </p>
          </div>
          <ProductCards products={productsList} />
        </div>
      </div>
    );
  } catch (error) {
    console.error('Failed to load products:', error);
    return (
      <div className="section-spacing">
        <div className="container-homepage">
          <div className="text-center max-w-3xl mx-auto mb-20 reveal">
            <div className="eyebrow mb-4">Products</div>
            <h1 className="text-[52px] sm:text-[64px] font-serif font-bold tracking-[-0.04em] leading-[1.05] mb-6 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
              Browse Products
            </h1>
            <p className="text-lg text-foreground leading-[1.7] text-pretty">
              Explore documentation and guides for all OMIX products.
            </p>
          </div>
          <ProductCards products={[]} />
        </div>
      </div>
    );
  }
}
