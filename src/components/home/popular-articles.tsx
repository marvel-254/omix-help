'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Eye, ArrowRight } from 'lucide-react';
import { iconSize } from '@/lib/icons';

interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  product: { name: string; slug: string } | null;
  category: { name: string; slug: string } | null;
  readingTime: number;
  viewCount: number;
  publishedAt: Date | null;
}

interface PopularArticlesProps {
  articles: Article[];
}

export function PopularArticles({ articles }: PopularArticlesProps) {
  return (
    <section className="section-spacing" aria-labelledby="popular-heading">
      <div className="container-homepage">
        <div className="flex items-baseline justify-between mb-10 sm:mb-12">
          <div>
            <div className="eyebrow mb-3">Trending</div>
            <h2
              id="popular-heading"
              className="text-[40px] sm:text-[48px] font-serif font-bold tracking-[-0.03em] leading-[1.1] text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Popular Articles
            </h2>
          </div>
          <Link
            href="/articles?sort=popular"
            className="text-base font-sans text-foreground hover:text-accent transition-colors self-end wobbly-md border-2 border-transparent hover:border-accent px-4 py-1"
          >
            View all
            <ArrowRight className={`${iconSize.xs} ml-1 inline-block transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <Link key={article.id} href={`/articles/${article.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
              <Card className="h-full group-hover:border-accent hover:shadow-hard hover:rotate-1">
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {article.product && (
                      <Badge variant="blue" className="text-xs">
                        {article.product.name}
                      </Badge>
                    )}
                    {article.category && (
                      <Badge variant="green" className="text-xs">
                        {article.category.name}
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-xl text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-4">
                    {article.title}
                  </h3>
                  {article.summary && (
                    <p className="text-base text-foreground leading-[1.6] line-clamp-3 mb-6">
                      {article.summary}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-sm text-foreground pt-4 border-t-2 border-border">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Clock className={iconSize.sm} aria-hidden="true" />
                        {article.readingTime} min read
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className={iconSize.sm} aria-hidden="true" />
                        {article.viewCount.toLocaleString()} views
                      </span>
                    </div>
                    <span className="text-base font-sans font-bold group-hover:opacity-70 transition-opacity flex items-center gap-1.5">
                      Read article
                      <ArrowRight className={`${iconSize.sm} transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
