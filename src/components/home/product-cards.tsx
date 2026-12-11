'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Building2, MessageSquare, Globe } from 'lucide-react';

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
    <section className="py-16 sm:py-20" aria-labelledby="products-heading">
      <div className="container-homepage">
        <div className="flex items-center justify-between mb-10">
          <h2 id="products-heading" className="text-[28px] sm:text-[36px] font-semibold tracking-tight">
            Browse by Product
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-accent-primary hover:underline flex items-center gap-1"
          >
            View all products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const Icon = productIcons[product.slug] || Building2;
            return (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group"
              >
                <Card className="h-full transition-shadow hover:shadow-md group-hover:border-accent-primary/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent-primary/10 flex items-center justify-center group-hover:bg-accent-primary/20 transition-colors">
                        <Icon className="h-6 w-6 text-accent-primary" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg text-foreground group-hover:text-accent-primary transition-colors">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-sm text-secondary line-clamp-2">
                          {product.description}
                        </p>
                        <div className="mt-4 flex items-center gap-3">
                          <Badge variant="secondary" className="text-xs">
                            {product.articleCount} articles
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-end">
                      <span className="text-sm font-medium text-accent-primary group-hover:underline flex items-center gap-1">
                        Browse documentation
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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