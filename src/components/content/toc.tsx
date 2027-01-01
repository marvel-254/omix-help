'use client';

import * as React from 'react';
import { ListChecks, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

function useActiveHeading(items: TocItem[]) {
  const [active, setActive] = React.useState<string>(items[0]?.id ?? '');

  React.useEffect(() => {
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '120px 0px -70% 0px', threshold: [0, 1] },
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return active;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  }
}

export function TocRail({ items }: { items: TocItem[] }) {
  const active = useActiveHeading(items);
  if (items.length < 2) return null;

  return (
    <nav aria-label="On this page" className="toc-rail hidden xl:block">
      <div className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100vh-var(--header-height)-3rem)] overflow-y-auto pr-2">
        <p className="mb-3 flex items-center gap-2 font-serif text-sm font-bold uppercase tracking-[0.16em] text-ink-soft">
          <ListChecks className="h-4 w-4" /> In this guide
        </p>
        <ul className="space-y-1 border-l-[3px] border-dashed border-ink/25 pl-3">
          {items.map((item) => (
            <li key={item.id} style={{ paddingLeft: item.level === 3 ? '0.85rem' : 0 }}>
              <button
                type="button"
                onClick={() => scrollToId(item.id)}
                aria-current={active === item.id ? 'true' : undefined}
                className={cn(
                  'block w-full rounded-lg px-2.5 py-1.5 text-left text-[0.95rem] leading-snug transition-all',
                  item.level === 3 ? 'text-[0.88rem] text-ink-soft' : 'font-bold',
                  active === item.id
                    ? 'bg-postit text-ink shadow-hard-sm ring-2 ring-ink'
                    : 'text-ink/75 hover:bg-cream hover:text-accent',
                )}
              >
                {item.text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function TocDisclosure({ items }: { items: TocItem[] }) {
  const [open, setOpen] = React.useState(false);
  const active = useActiveHeading(items);
  if (items.length < 2) return null;

  return (
    <div className="mb-8 overflow-hidden rounded-2xl border-[2.5px] border-ink bg-cream shadow-card xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left"
      >
        <span className="flex items-center gap-2 font-serif text-lg font-bold">
          <ListChecks className="h-5 w-5 text-accent" /> In this guide
        </span>
        <ChevronDown className={cn('h-5 w-5 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <ul className="space-y-1 border-t-2 border-dashed border-ink/20 px-3 py-3">
          {items.map((item) => (
            <li key={item.id} style={{ paddingLeft: item.level === 3 ? '0.85rem' : 0 }}>
              <button
                type="button"
                onClick={() => {
                  scrollToId(item.id);
                  setOpen(false);
                }}
                className={cn(
                  'block w-full rounded-lg px-3 py-2 text-left',
                  item.level === 3 ? 'text-[0.9rem] text-ink-soft' : 'font-bold',
                  active === item.id ? 'bg-postit' : 'hover:bg-card',
                )}
              >
                {item.text}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
