import Link from 'next/link';
import { Clock, ArrowUpRight } from 'lucide-react';
import { Icon } from '@/components/brand/icon';

export interface RowArticle {
  slug: string;
  title: string;
  summary?: string | null;
  readingTime?: number;
  updatedAt?: string | null;
  productName?: string;
  productSlug?: string;
  categoryName?: string;
  categorySlug?: string;
}

function formatShortDate(value?: string | Date | null) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function ArticleRow({
  article,
  index,
  showSummary = true,
  showMeta = true,
}: {
  article: RowArticle;
  index?: number;
  showSummary?: boolean;
  showMeta?: boolean;
}) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group relative flex items-start gap-4 rounded-2xl border-2 border-transparent px-3 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-card hover:px-5 hover:shadow-hard-sm sm:gap-6 sm:px-4 sm:hover:px-6"
    >
      {typeof index === 'number' && (
        <span
          aria-hidden
          className="mt-0.5 hidden w-10 shrink-0 select-none font-serif text-3xl font-bold leading-none text-ink/25 transition-colors group-hover:text-accent sm:block"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      )}

      <span className="min-w-0 flex-1">
        {(article.productName || article.categoryName) && (
          <span className="mb-2 flex flex-wrap items-center gap-1.5">
            {article.productName && (
              <span className="tag tag-blue !px-2 !py-1 !text-[0.68rem]">{article.productName}</span>
            )}
            {article.categoryName && (
              <span className="tag tag-soft !px-2 !py-1 !text-[0.68rem]">{article.categoryName}</span>
            )}
          </span>
        )}
        <span className="block font-serif text-[1.35rem] font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent sm:text-[1.5rem]">
          {article.title}
        </span>
        {showSummary && article.summary && (
          <span className="mt-1.5 block max-w-[62ch] text-[1.02rem] leading-relaxed text-ink-soft line-clamp-2">
            {article.summary}
          </span>
        )}
        {showMeta && (
          <span className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
            {typeof article.readingTime === 'number' && article.readingTime > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {article.readingTime} min read
              </span>
            )}
            {article.updatedAt && (
              <span className="inline-flex items-center gap-1.5">
                <Icon name="refresh" className="h-3.5 w-3.5" /> Updated {formatShortDate(article.updatedAt)}
              </span>
            )}
          </span>
        )}
      </span>

      <span
        aria-hidden
        className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-card shadow-hard-sm transition-all duration-200 group-hover:bg-accent group-hover:text-white group-hover:shadow-hard"
      >
        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
      </span>
    </Link>
  );
}

export function ArticleRowSkeleton() {
  return (
    <div className="flex items-start gap-5 px-4 py-6">
      <div className="skeleton hidden h-9 w-10 sm:block" />
      <div className="flex-1 space-y-3">
        <div className="skeleton h-4 w-40" />
        <div className="skeleton h-7 w-3/4" />
        <div className="skeleton h-4 w-full" />
      </div>
    </div>
  );
}
