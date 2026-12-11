'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Building2, MessageSquare, Globe } from 'lucide-react';
import { iconSize } from '@/lib/icons';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconUrl: string | null;
  articleCount: number;
}

const productIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  aide: Building2,
  bro: MessageSquare,
  'omix-websites': Globe,
};

interface ProductCardsProps {
  products: Product[];
}

export function ProductCards({ products }: ProductCardsProps) {
  return (
    <section className="section-spacing" aria-labelledby="products-heading">
      <div className="container-homepage">
        <div className="flex items-baseline justify-between mb-8 sm:mb-10">
          <h2
            id="products-heading"
            className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.1]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Browse by Product
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-text-muted hover:text-foreground transition-colors"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product, index) => {
            const Icon = productIcons[product.slug] || Building2;
            return (
              <Link key={product.id} href={`/products/${product.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
                <Card className="h-full border border-border rounded-[var(--radius-card)] bg-surface transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-border-strong group-hover:border-foreground/10">
                  <CardContent className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-canvas-warm border border-border"
                        style={{ transition: 'background-color 200ms ease, border-color 200ms ease' }}
                      >
                        <Icon className={`${iconSize.lg} text-foreground`} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-lg text-foreground tracking-[-0.01em]">
                          {product.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-text-muted leading-[1.5] line-clamp-2">
                          {product.description}
                        </p>
                        <div className="mt-4">
                          <Badge variant="secondary" className="text-xs bg-canvas-warm text-text-muted">
                            {product.articleCount} articles
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center justify-end">
                      <span className="text-sm font-medium text-foreground group-hover:opacity-70 transition-opacity flex items-center gap-1">
                        Browse
                        <ArrowRight className={`${iconSize.sm} transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}