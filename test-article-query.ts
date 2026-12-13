import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { articles, products, categories, articleViews } from './src/db/schema';
import { eq, desc, sql } from 'drizzle-orm';

const DATABASE_URL = process.env.DATABASE_URL!;
const sqlDb = neon(DATABASE_URL);
const db = drizzle(sqlDb);

async function testQuery() {
  const slug = 'getting-started-with-aide';
  
  try {
    const articleData = await db
      .select({
        id: articles.id,
        title: articles.title,
        slug: articles.slug,
        summary: articles.summary,
        contentJson: articles.contentJson,
        status: articles.status,
        product: {
          id: products.id,
          name: products.name,
          slug: products.slug,
          description: products.description,
        },
        category: {
          name: categories.name,
          slug: categories.slug,
          description: categories.description,
        },
        readingTime: articles.readingTime,
        publishedAt: articles.publishedAt,
        updatedAt: articles.updatedAt,
        relatedArticles: sql`
          (SELECT json_agg(
            json_build_object(
              'id', a.id,
              'title', a.title,
              'slug', a.slug
            )
            FROM articles a
            WHERE (a.category_id = ${articles.categoryId} OR a.product_id = ${articles.productId})
              AND a.id != ${articles.id}
              AND a.status = 'published'
            LIMIT 5)
        `,
      })
      .from(articles)
      .leftJoin(categories, eq(articles.categoryId, categories.id))
      .leftJoin(products, eq(articles.productId, products.id))
      .where(eq(articles.slug, slug))
      .limit(1);

    console.log('Article data:', JSON.stringify(articleData, null, 2));
  } catch (error) {
    console.error('Error:', error);
  }
}

testQuery();
