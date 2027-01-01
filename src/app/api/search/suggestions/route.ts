import { NextRequest, NextResponse } from 'next/server';
import { getSuggestions } from '@/content/search';

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? '';
  if (q.trim().length < 2) {
    return NextResponse.json({ suggestions: [] });
  }
  return NextResponse.json({ suggestions: getSuggestions(q, 8) });
}
