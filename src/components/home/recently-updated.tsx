'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, ArrowRight, RefreshCw } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { ProductArticle } from '@/lib/types';

interface RecentlyUpdatedArticle {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  product: { name: string; slug: string };
  category: { name: string; slug: string } | null;
  readingTime: number;
  updatedAt: Date | null;
}

interface RecentlyUpdatedProps {
  articles: RecentlyUpdatedArticle[];
}

export function RecentlyUpdated({ articles }: RecentlyUpdatedProps) {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="recent-heading">
      <div className="container-homepage">
        <div className="flex items-center justify-between mb-10">
          <h2 id="recent-heading" className="text-[28px] sm:text-[36px] font-semibold tracking-tight flex items-center gap-2">
            <RefreshCw className="h-6 w-6 text-accent-primary" aria-hidden="true" />
            Recently Updated
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link key={article.id} href={`/articles/${article.slug}`} className="group">
              <Card className="h-full transition-shadow hover:shadow-md group-hover:border-accent-primary/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {article.product.name}
                    </Badge>
                    {article.category && (
                      <Badge variant="outline" className="text-xs">
                        {article.category.name}
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-accent-primary transition-colors line-clamp-2 mb-2">
                    {article.title}
                  </h3>
                  {article.summary && (
                    <p className="text-sm text-secondary line-clamp-3 mb-4">
                      {article.summary}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {article.readingTime} min read
                      </span>
                      <span className="flex items-center gap-1 text-accent-primary">
                        <RefreshCw className="h-3 w-3" aria-hidden="true" />
                        Updated {article.updatedAt ? formatDate(article.updatedAt) : 'Unknown date'}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-accent-primary group-hover:underline flex items-center gap-1">
                      Read article
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}