'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, BookOpen, Shield, Zap, CreditCard, Plug2, AlertTriangle, Lock, HelpCircle } from 'lucide-react';
import { iconSize } from '@/lib/icons';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  articleCount: number;
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'getting-started': BookOpen,
  'account-security': Shield,
  'features-usage': Zap,
  'billing-subscriptions': CreditCard,
  'integrations': Plug2,
  'troubleshooting': AlertTriangle,
  'privacy-data': Lock,
  'frequently-asked-questions': HelpCircle,
};

interface CategoryCardsProps {
  categories: Category[];
}

export function CategoryCards({ categories }: CategoryCardsProps) {
  return (
    <section className="section-spacing" aria-labelledby="categories-heading">
      <div className="container-homepage">
        <div className="flex items-baseline justify-between mb-8 sm:mb-10">
          <h2
            id="categories-heading"
            className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.1]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Browse by Category
          </h2>
          <Link
            href="/categories"
            className="text-sm font-medium text-text-muted hover:text-foreground transition-colors"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.slug] || HelpCircle;
            return (
              <Link key={category.id} href={`/categories/${category.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
                <Card className="h-full border border-border rounded-[var(--radius-card)] bg-surface transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-border-strong group-hover:border-foreground/10">
                  <CardContent className="p-5 sm:p-6 text-center">
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center mx-auto bg-canvas-warm border border-border"
                      style={{ transition: 'background-color 200ms ease, border-color 200ms ease' }}
                    >
                      <Icon className={`${iconSize.lg} text-foreground`} aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-medium text-sm text-foreground group-hover:text-foreground/70 transition-colors line-clamp-1">
                      {category.name}
                    </h3>
                    <Badge variant="secondary" className="mt-2 text-xs bg-canvas-warm text-text-muted">
                      {category.articleCount} articles
                    </Badge>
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