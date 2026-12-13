import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { articles } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const databaseUrl = process.env.DATABASE_URL;
    
    if (!databaseUrl) {
      return NextResponse.json({ error: 'DATABASE_URL not set' }, { status: 500 });
    }

    const sql = neon(databaseUrl);
    const db = drizzle(sql);

    // Test query
    const test = await db
      .select({ id: articles.id, slug: articles.slug, status: articles.status })
      .from(articles)
      .where(eq(articles.slug, 'getting-started-with-aide'))
      .limit(1);

    return NextResponse.json({ 
      databaseUrl: databaseUrl ? 'SET (hidden)' : 'NOT SET',
      testQuery: test.length > 0 ? 'FOUND' : 'NOT FOUND',
      article: test[0] || null,
    });
  } catch (error: any) {
    return NextResponse.json({ 
      error: error.message,
      stack: error.stack,
    }, { status: 500 });
  }
}