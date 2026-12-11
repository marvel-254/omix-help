import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { articles, products, categories } from '@/db/schema';
import { ilike, or, and, eq, desc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query || query.length < 2) {
    return NextResponse.json({ suggestions: [] });
  }

  try {
    const searchTerm = `%${query}%`;

    const articleResults = await db
      .select({
        id: articles.id,
        title: articles.title,
        slug: articles.slug,
        type: articles.id,
      })
      .from(articles)
      .where(
        and(
          eq(articles.status, 'published'),
          or(
            ilike(articles.title, searchTerm),
            ilike(articles.summary, searchTerm)
          )
        )
      )
      .orderBy(desc(articles.publishedAt))
      .limit(5);

    const productResults = await db
      .select({
        id: products.id,
        title: products.name,
        slug: products.slug,
        type: products.id,
      })
      .from(products)
      .where(
        and(
          eq(products.status, 'published'),
          or(
            ilike(products.name, searchTerm),
            ilike(products.description, searchTerm)
          )
        )
      )
      .orderBy(products.displayOrder)
      .limit(3);

    const categoryResults = await db
      .select({
        id: categories.id,
        title: categories.name,
        slug: categories.slug,
        type: categories.id,
      })
      .from(categories)
      .where(ilike(categories.name, searchTerm))
      .orderBy(categories.displayOrder)
      .limit(3);

    const suggestions = [
      ...articleResults.map((a) => ({ id: a.id, title: a.title, type: 'article' as const, slug: a.slug })),
      ...productResults.map((p) => ({ id: p.id, title: p.title, type: 'product' as const, slug: p.slug })),
      ...categoryResults.map((c) => ({ id: c.id, title: c.title, type: 'category' as const, slug: c.slug })),
    ].slice(0, 8);

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error('Search suggestions error:', error);
    return NextResponse.json({ suggestions: [] });
  }
}