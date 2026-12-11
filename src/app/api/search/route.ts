import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { articles, products, categories } from '@/db/schema';
import { ilike, or, and, eq, desc, sql } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q') || '';
  const productId = searchParams.get('product');
  const categoryId = searchParams.get('category');

  try {
    let whereConditions = [eq(articles.status, 'published')];

    if (query.length >= 2) {
      const searchTerm = `%${query}%`;
      const searchConditions = or(
        ilike(articles.title, searchTerm),
        ilike(articles.summary, searchTerm),
        ilike(sql`${articles.contentJson}::text`, searchTerm)
      );
      if (searchConditions) {
        whereConditions.push(searchConditions);
      }
    }

    if (productId) {
      whereConditions.push(eq(articles.productId, productId));
    }

    if (categoryId) {
      whereConditions.push(eq(articles.categoryId, categoryId));
    }

    const results = await db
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
      .where(and(...whereConditions))
      .orderBy(desc(articles.publishedAt))
      .limit(50);

    const formattedResults = results.map((r) => ({
      ...r,
      viewCount: Number(r.viewCount),
      category: r.category?.name ? { name: r.category.name, slug: r.category.slug } : null,
    }));

    return NextResponse.json({ results: formattedResults });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ results: [] });
  }
}