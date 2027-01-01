import { NextRequest, NextResponse } from 'next/server';
import { searchArticles } from '@/content/search';

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const query = sp.get('q') ?? '';
  const product = sp.get('product') ?? undefined;
  const category = sp.get('category') ?? undefined;

  const results = searchArticles(query, { product, category }).slice(0, 50);
  return NextResponse.json({ results });
}
