'use client';

import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { iconSize } from '@/lib/icons';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ArticleNavItem {
  title: string;
  slug: string;
}

interface ArticleNavProps {
  previous?: ArticleNavItem | null;
  next?: ArticleNavItem | null;
  className?: string;
}

export function ArticleNav({ previous, next, className }: ArticleNavProps) {
  if (!previous && !next) return null;

  return (
    <nav className={cn('article-nav mt-16 pt-8 border-t border-border', className)} aria-label="Article navigation">
      {previous && (
        <Link
          href={`/articles/${previous.slug}`}
          className="article-nav-link"
          aria-label={`Previous article: ${previous.title}`}
        >
          <span className="article-nav-label flex items-center gap-1">
            <ChevronLeft className={iconSize.xs} aria-hidden="true" />
            Previous
          </span>
          <span className="article-nav-title">{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link
          href={`/articles/${next.slug}`}
          className={cn('article-nav-link next', { '!flex-1': !previous })}
          aria-label={`Next article: ${next.title}`}
        >
          <span className="article-nav-label flex items-center gap-1 justify-end">
            Next
            <ChevronRight className={iconSize.xs} aria-hidden="true" />
          </span>
          <span className="article-nav-title">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}

export function ArticleNavLink({ 
  href, 
  title, 
  direction = 'next',
  className 
}: { 
  href: string; 
  title: string; 
  direction?: 'prev' | 'next';
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn('article-nav-link', direction === 'next' && 'next', className)}
      aria-label={`${direction === 'prev' ? 'Previous' : 'Next'} article: ${title}`}
    >
      <span className={cn('article-nav-label flex items-center gap-1', direction === 'next' && 'justify-end')}>
        {direction === 'prev' && <ChevronLeft className={iconSize.xs} aria-hidden="true" />}
        <span>{direction === 'prev' ? 'Previous' : 'Next'}</span>
        {direction === 'next' && <ChevronRight className={iconSize.xs} aria-hidden="true" />}
      </span>
      <span className="article-nav-title">{title}</span>
    </Link>
  );
}