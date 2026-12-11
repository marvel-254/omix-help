'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, ArrowRight, RefreshCw } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { iconSize } from '@/lib/icons';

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
    <section className="section-spacing" aria-labelledby="recent-heading">
      <div className="container-homepage">
        <div className="flex items-baseline justify-between mb-8 sm:mb-10">
          <h2
            id="recent-heading"
            className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.1]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Recently Updated
          </h2>
          <Link
            href="/articles?sort=recent"
            className="text-sm font-medium text-text-muted hover:text-foreground transition-colors"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {articles.map((article, index) => (
            <Link key={article.id} href={`/articles/${article.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
              <Card className="h-full border border-border rounded-[var(--radius-card)] bg-surface transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-border-strong group-hover:border-foreground/10">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="secondary" className="text-xs bg-canvas-warm text-text-muted">
                      {article.product.name}
                    </Badge>
                    {article.category && (
                      <Badge variant="secondary" className="text-xs bg-canvas-warm text-text-muted">
                        {article.category.name}
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-medium text-lg text-foreground group-hover:text-foreground/70 transition-colors line-clamp-2 mb-3">
                    {article.title}
                  </h3>
                  {article.summary && (
                    <p className="text-sm text-text-muted leading-[1.5] line-clamp-3 mb-5">
                      {article.summary}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <RefreshCw className={iconSize.sm} aria-hidden="true" />
                      Updated {article.updatedAt ? formatDate(article.updatedAt) : 'Unknown date'}
                    </span>
                    <span className="text-sm font-medium text-foreground group-hover:opacity-70 transition-opacity flex items-center gap-1">
                      Read article
                      <ArrowRight className={`${iconSize.sm} transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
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