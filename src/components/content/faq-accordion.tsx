'use client';

import * as React from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FaqItem } from '@/content/types';

export function FaqAccordion({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(defaultOpen);

  return (
    <div className="space-y-3.5">
      {items.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div
            key={faq.q}
            className={cn(
              'overflow-hidden rounded-2xl border-[2.5px] border-ink bg-card transition-shadow',
              open ? 'shadow-hard' : 'shadow-card hover:shadow-hard-sm',
            )}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="font-serif text-[1.15rem] font-bold leading-snug sm:text-[1.3rem]">
                  {faq.q}
                </span>
                <span
                  className={cn(
                    'grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink transition-all duration-300',
                    open ? 'rotate-45 bg-accent text-white' : 'bg-postit',
                  )}
                >
                  <Plus className="h-5 w-5" strokeWidth={3} />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-trigger-${i}`}
              className={cn(
                'grid transition-all duration-300 ease-out',
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[1.05rem] leading-relaxed text-ink-soft sm:px-6 sm:pb-6">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
