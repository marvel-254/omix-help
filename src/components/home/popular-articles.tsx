'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Eye, ArrowRight } from 'lucide-react';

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
    <section className="py-16 sm:py-20" aria-labelledby="popular-heading">
      <div className="container-homepage">
        <div className="flex items-center justify-between mb-10">
          <h2 id="popular-heading" className="text-[28px] sm:text-[36px] font-semibold tracking-tight">
            Popular Articles
          </h2>
          <Link
            href="/articles?sort=popular"
            className="text-sm font-medium text-accent-primary hover:underline flex items-center gap-1"
          >
            View all
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link key={article.id} href={`/articles/${article.slug}`} className="group">
              <Card className="h-full transition-shadow hover:shadow-md group-hover:border-accent-primary/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {article.product?.name || 'Product'}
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
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" aria-hidden="true" />
                        {article.viewCount.toLocaleString()} views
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