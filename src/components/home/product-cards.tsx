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
        <div className="flex items-baseline justify-between mb-10 sm:mb-12">
          <div>
            <div className="eyebrow mb-3">Products</div>
            <h2
              id="products-heading"
              className="text-[40px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Browse by Product
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-text-muted hover:text-foreground transition-colors self-end"
          >
            View all
            <ArrowRight className={`${iconSize.xs} ml-1 inline-block transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => {
            const Icon = productIcons[product.slug] || Building2;
            return (
              <Link key={product.id} href={`/products/${product.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
                <div className="card-shell h-full group-hover:border-foreground/20">
                  <div className="card-core h-full p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-canvas-warm border border-border"
                        style={{ transition: 'background-color var(--duration-base) var(--ease-out), border-color var(--duration-base) var(--ease-out)' }}
                      >
                        <Icon className={`${iconSize.lg} text-foreground`} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-lg text-foreground tracking-[-0.01em]">
                          {product.name}
                        </h3>
                        <p className="mt-2 text-sm text-text-muted leading-[1.6] line-clamp-2">
                          {product.description}
                        </p>
                        <div className="mt-4">
                          <span className="tag tag-blue text-xs">
                            {product.articleCount} articles
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border flex items-center justify-end">
                      <span className="text-sm font-medium text-foreground group-hover:opacity-70 transition-opacity flex items-center gap-1.5">
                        Browse
                        <ArrowRight className={`${iconSize.sm} transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}