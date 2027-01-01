'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/brand/icon';

export interface DirectoryArticle {
  slug: string;
  title: string;
}
export interface DirectoryCategory {
  slug: string;
  name: string;
  description: string;
  icon: string;
  articleCount: number;
  articles: DirectoryArticle[];
}
export interface DirectoryGroup {
  productSlug: string;
  productName: string;
  productIcon: string;
  accent: 'red' | 'blue' | 'amber';
  categories: DirectoryCategory[];
}

const ACCENT: Record<string, { chip: string; tabActive: string; ring: string }> = {
  red: { chip: 'bg-accent text-white', tabActive: 'bg-accent text-white border-ink', ring: 'hover:border-accent' },
  blue: { chip: 'bg-secondary text-white', tabActive: 'bg-secondary text-white border-ink', ring: 'hover:border-secondary' },
  amber: { chip: 'bg-amber text-white', tabActive: 'bg-amber text-white border-ink', ring: 'hover:border-amber' },
};

export function TopicDirectory({ groups }: { groups: DirectoryGroup[] }) {
  const [active, setActive] = React.useState(groups[0]?.productSlug ?? 'aide');
  const group = groups.find((g) => g.productSlug === active) ?? groups[0];
  if (!group) return null;
  const accent = ACCENT[group.accent] ?? ACCENT.red;

  return (
    <div>
      {/* Tabs */}
      <div role="tablist" aria-label="Choose a product" className="mb-9 flex flex-wrap gap-2.5">
        {groups.map((g) => {
          const selected = g.productSlug === active;
          const a = ACCENT[g.accent] ?? ACCENT.red;
          return (
            <button
              key={g.productSlug}
              role="tab"
              aria-selected={selected}
              type="button"
              onClick={() => setActive(g.productSlug)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink px-5 py-2.5 font-serif text-lg font-bold transition-all',
                selected
                  ? cn('shadow-hard', a.tabActive)
                  : 'bg-card text-ink shadow-hard-sm hover:-translate-y-0.5 hover:bg-cream',
              )}
            >
              <Icon name={g.productIcon} className="h-5 w-5" />
              {g.productName}
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-xs font-sans font-bold',
                  selected ? 'bg-white/25' : 'bg-muted',
                )}
              >
                {g.categories.reduce((n, c) => n + c.articleCount, 0)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Panels */}
      <div key={group.productSlug} className="animate-slide-down grid gap-5 md:grid-cols-2">
        {group.categories.map((cat, i) => (
          <article
            key={cat.slug}
            className={cn(
              'card card-interactive group/cat flex flex-col p-6',
              i % 3 === 1 && 'md:translate-y-0',
            )}
          >
            <div className="flex items-start gap-4">
              <span
                className={cn(
                  'grid h-13 w-13 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink p-3 shadow-hard-sm',
                  accent.chip,
                )}
                style={{ width: '3.25rem', height: '3.25rem' }}
              >
                <Icon name={cat.icon} className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-[1.45rem] font-bold leading-tight">
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="decoration-accent decoration-[3px] underline-offset-4 hover:underline"
                    >
                      {cat.name}
                    </Link>
                  </h3>
                  <Link
                    href={`/categories/${cat.slug}`}
                    aria-label={`Open ${cat.name}`}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-card transition-all group-hover/cat:rotate-45 group-hover/cat:bg-ink group-hover/cat:text-paper"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </div>
                <p className="mt-1 text-[0.98rem] leading-relaxed text-ink-soft">{cat.description}</p>
              </div>
            </div>

            {cat.articles.length > 0 && (
              <ul className="mt-4 space-y-1.5 border-t-2 border-dashed border-ink/15 pt-4">
                {cat.articles.slice(0, 3).map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/articles/${a.slug}`}
                      className="group/link flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[1.02rem] transition-colors hover:bg-cream"
                    >
                      <BookOpen className="h-4 w-4 shrink-0 text-accent" />
                      <span className="flex-1 truncate font-bold text-ink/85 group-hover/link:text-accent">
                        {a.title}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <Link
              href={`/categories/${cat.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 px-2 text-sm font-bold text-blue-deep hover:underline"
            >
              View {cat.articleCount} {cat.articleCount === 1 ? 'guide' : 'guides'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
