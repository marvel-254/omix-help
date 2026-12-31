'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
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
        <div className="flex items-baseline justify-between mb-10 sm:mb-12">
          <div>
            <div className="eyebrow mb-3">Categories</div>
            <h2
              id="categories-heading"
              className="text-[40px] sm:text-[48px] font-serif font-bold tracking-[-0.03em] leading-[1.1] text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Browse by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-base font-sans text-foreground hover:text-accent transition-colors self-end wobbly-md border-2 border-transparent hover:border-accent px-4 py-1"
          >
            View all
            <ArrowRight className={`${iconSize.xs} ml-1 inline-block transition-transform group-hover:translate-x-0.5`} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.slug] || HelpCircle;
            return (
              <Link key={category.id} href={`/categories/${category.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
                <Card className="h-full group-hover:border-accent hover:shadow-hard hover:rotate-1">
                  <div className="p-5 sm:p-6 text-center">
                    <div className="flex-shrink-0 w-12 h-12 wobbly-md flex items-center justify-center mx-auto bg-card border-2 border-border">
                      <Icon className={`${iconSize.lg} text-foreground`} aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-serif font-bold text-lg text-foreground group-hover:text-accent transition-colors line-clamp-1">
                      {category.name}
                    </h3>
                    <Badge variant="green" className="mt-2 inline-block">
                      {category.articleCount} articles
                    </Badge>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
