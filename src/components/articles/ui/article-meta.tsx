'use client';

import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { iconSize } from '@/lib/icons';
import { Calendar, Clock, Eye, User, GitCommit, Shield, Tag, ExternalLink, Share2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface ArticleMetaProps {
  readingTime?: number | null;
  viewCount?: number;
  publishedAt?: Date | string | null;
  updatedAt?: Date | string | null;
  authorName?: string | null;
  authorAvatar?: string | null;
  version?: string | null;
  categories?: Array<{ name: string; slug: string }>;
  showIcons?: boolean;
  className?: string;
}

export function ArticleMeta({
  readingTime,
  viewCount,
  publishedAt,
  updatedAt,
  authorName,
  authorAvatar,
  version,
  categories = [],
  showIcons = true,
  className,
}: ArticleMetaProps) {
  const [copied, setCopied] = React.useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // User cancelled share
    }
  };

  const isUpdated = updatedAt && publishedAt && new Date(updatedAt).getTime() > new Date(publishedAt).getTime();

  const metaItems = [
    authorName && {
      label: 'By',
      value: authorName,
      icon: User,
    },
    readingTime && {
      label: null,
      value: `${readingTime} min read`,
      icon: Clock,
    },
    Number(viewCount) > 0 && {
      label: null,
      value: `${Number(viewCount).toLocaleString()} views`,
      icon: Eye,
    },
    publishedAt && {
      label: 'Published',
      value: formatDate(new Date(publishedAt)),
      icon: Calendar,
    },
    isUpdated && updatedAt && {
      label: 'Updated',
      value: formatDate(new Date(updatedAt)),
      icon: GitCommit,
    },
    version && {
      label: 'Version',
      value: version,
      icon: Tag,
    },
  ].filter(Boolean) as Array<{
    label: string | null;
    value: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;

  return (
    <div className={cn('article-meta flex flex-wrap items-center gap-x-6 gap-y-3 border-t-2 border-border pt-6 mt-8 mb-8 reveal', className)}>
      {authorName && (
        <span className="flex items-center gap-2.5">
          {authorAvatar ? (
            <img
              src={authorAvatar}
              alt=""
              width={32}
              height={32}
              className="w-8 h-8 wobbly-md border-2 border-border object-cover bg-card"
            />
          ) : (
            <span className="w-8 h-8 wobbly-md bg-card border-2 border-border flex items-center justify-center text-xs font-serif font-bold text-foreground capitalize">
              {authorName.charAt(0)}
            </span>
          )}
          <span className="flex flex-col leading-tight">
            <span className="text-xs font-serif font-bold text-foreground">
              {authorName}
            </span>
            <span className="text-[11px] text-foreground/70 uppercase tracking-wide">
              Author
            </span>
          </span>
        </span>
      )}

      <span className="hidden sm:block w-px h-5 bg-border" aria-hidden="true" />

      {metaItems.map((item, index) => (
        <span key={index} className="flex items-center gap-1.5 text-sm text-foreground/90">
          {showIcons && item.icon && (
            <item.icon className={iconSize.sm} aria-hidden="true" />
          )}
          {item.label && (
            <span className="text-[11px] uppercase tracking-wide text-foreground/70">
              {item.label}
            </span>
          )}
          <span className="font-serif font-bold text-foreground">
            {item.value}
          </span>
        </span>
      ))}

      {categories.length > 0 && (
        <>
          <span className="hidden sm:block w-px h-5 bg-border" aria-hidden="true" />
          <span className="flex items-center gap-2">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="badge-hand tag-green text-xs hover:text-accent transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </span>
        </>
      )}

      <span className="ml-auto flex items-center gap-2">
        <button
          onClick={handleShare}
          className="btn-ghost h-8 px-3 text-xs text-foreground/90 hover:text-accent hover:bg-accent transition-colors flex items-center gap-1.5"
          title={copied ? 'Link copied!' : 'Share this article'}
        >
          {copied ? (
            <span className="text-accent font-serif font-bold">Copied!</span>
          ) : (
            <>
              <Share2 className={iconSize.sm} aria-hidden="true" />
              Share
            </>
          )}
        </button>
      </span>
    </div>
  );
}
