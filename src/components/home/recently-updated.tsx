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
        <div className="flex items-baseline justify-between mb-10 sm:mb-12">
          <div>
            <div className="eyebrow mb-3">Fresh Content</div>
            <h2
              id="recent-heading"
              className="text-[40px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Recently Updated
            </h2>
          </div>
          <Link
            href="/articles?sort=recent"
            className="text-sm font-medium text-text-muted hover:text-foreground transition-colors self-end"
          >
            View all
            <ArrowRight className={`${iconSize.xs} ml-1 inline-block transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <Link key={article.id} href={`/articles/${article.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
              <div className="card-shell h-full group-hover:border-foreground/20">
                <div className="card-core h-full p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="tag tag-blue text-xs">
                      {article.product.name}
                    </span>
                    {article.category && (
                      <span className="tag tag-green text-xs">
                        {article.category.name}
                      </span>
                    )}
                  </div>
                  <h3 className="font-medium text-lg text-foreground group-hover:text-foreground/70 transition-colors line-clamp-2 mb-4">
                    {article.title}
                  </h3>
                  {article.summary && (
                    <p className="text-sm text-text-muted leading-[1.6] line-clamp-3 mb-6">
                      {article.summary}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-xs text-text-muted pt-4 border-t border-border">
                    <span className="flex items-center gap-1">
                      <RefreshCw className={iconSize.sm} aria-hidden="true" />
                      Updated {article.updatedAt ? formatDate(article.updatedAt) : 'Unknown date'}
                    </span>
                    <span className="text-sm font-medium text-foreground group-hover:opacity-70 transition-opacity flex items-center gap-1.5">
                      Read article
                      <ArrowRight className={`${iconSize.sm} transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}