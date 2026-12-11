'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, BookOpen, Shield, Zap, CreditCard, Plug2, AlertTriangle, Lock, HelpCircle } from 'lucide-react';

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
    <section className="py-16 sm:py-20" aria-labelledby="categories-heading">
      <div className="container-homepage">
        <div className="flex items-center justify-between mb-10">
          <h2 id="categories-heading" className="text-[28px] sm:text-[36px] font-semibold tracking-tight">
            Browse by Category
          </h2>
          <Link
            href="/categories"
            className="text-sm font-medium text-accent-primary hover:underline flex items-center gap-1"
          >
            View all categories
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug] || HelpCircle;
            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group"
              >
                <Card className="h-full transition-all hover:shadow-md group-hover:border-accent-primary/50 group-hover:bg-accent-primary/5">
                  <CardContent className="p-4 sm:p-5 text-center">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center mx-auto group-hover:bg-accent-primary/20 transition-colors">
                      <Icon className="h-5 w-5 text-accent-primary" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-medium text-sm text-foreground group-hover:text-accent-primary transition-colors line-clamp-1">
                      {category.name}
                    </h3>
                    <Badge variant="secondary" className="mt-2 text-xs">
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