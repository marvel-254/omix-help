import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, className = '' }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-7 ${className}`}>
      <ol className="flex flex-wrap items-center gap-1 text-[0.95rem] text-ink-soft">
        <li className="flex items-center">
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg px-2 py-1 font-bold transition-colors hover:bg-cream hover:text-accent"
          >
            <Home className="h-4 w-4" /> Home
          </Link>
        </li>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex min-w-0 items-center gap-1">
              <ChevronRight className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className="truncate rounded-lg px-2 py-1 font-bold transition-colors hover:bg-cream hover:text-accent"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? 'page' : undefined}
                  className="truncate rounded-lg px-2 py-1 font-serif font-bold text-ink"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
