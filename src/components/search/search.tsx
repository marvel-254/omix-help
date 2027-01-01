'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, CornerDownLeft, Command, FileText, Box, Folder } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/brand/icon';

interface Suggestion {
  id: string;
  title: string;
  type: 'article' | 'product' | 'category';
  slug: string;
  href: string;
  subtitle?: string;
}

function useSuggestions(query: string) {
  const [items, setItems] = React.useState<Suggestion[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const value = query.trim();
    if (value.length < 2) {
      setItems([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/search/suggestions?q=${encodeURIComponent(value)}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('bad');
        const data = await res.json();
        setItems(Array.isArray(data.suggestions) ? data.suggestions : []);
      } catch {
        if (!controller.signal.aborted) setItems([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 140);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return { items, loading };
}

function TypeGlyph({ type }: { type: Suggestion['type'] }) {
  if (type === 'product') return <Box className="h-4 w-4 shrink-0 text-blue" aria-hidden />;
  if (type === 'category') return <Folder className="h-4 w-4 shrink-0 text-amber" aria-hidden />;
  return <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden />;
}

function SuggestionRows({
  items,
  active,
  onPick,
  onHover,
  idPrefix,
}: {
  items: Suggestion[];
  active: number;
  onPick: (s: Suggestion) => void;
  onHover: (i: number) => void;
  idPrefix: string;
}) {
  if (items.length === 0) return null;
  return (
    <ul role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
      {items.map((s, i) => (
        <li key={`${s.type}-${s.id}`} role="option" aria-selected={active === i} id={`${idPrefix}-opt-${i}`}>
          <button
            type="button"
            onMouseEnter={() => onHover(i)}
            onClick={() => onPick(s)}
            className={cn(
              'flex w-full items-center gap-3 rounded-xl border-2 border-transparent px-3 py-2.5 text-left transition-colors',
              active === i ? 'border-ink bg-cream shadow-hard-sm' : 'hover:bg-cream',
            )}
          >
            <TypeGlyph type={s.type} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-serif text-[1.02rem] font-bold leading-tight text-ink">
                {s.title}
              </span>
              {s.subtitle && (
                <span className="block truncate text-sm text-ink-soft">{s.subtitle}</span>
              )}
            </span>
            <span className="hidden shrink-0 rounded-md border-2 border-ink/15 px-1.5 py-0.5 text-[0.68rem] uppercase tracking-wider text-ink-soft sm:inline">
              {s.type}
            </span>
            <CornerDownLeft className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Header command palette ---------------- */

export function HeaderSearchButton({ className }: { className?: string }) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [active, setActive] = React.useState(-1);
  const { items, loading } = useSuggestions(query);
  const router = useRouter();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  React.useEffect(() => {
    if (open) {
      setQuery('');
      setActive(-1);
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  const go = React.useCallback(
    (s?: Suggestion) => {
      if (s) {
        setOpen(false);
        router.push(s.href);
      } else if (query.trim()) {
        setOpen(false);
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      }
    },
    [query, router],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (items.length ? (i + 1) % items.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (items.length ? (i - 1 + items.length) % items.length : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (active >= 0 && items[active]) go(items[active]);
      else go();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search guides (Ctrl or Command K)"
        className={cn(
          'group inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-card px-3 text-ink shadow-hard-sm transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none sm:px-4',
          className,
        )}
      >
        <Search className="h-5 w-5" aria-hidden />
        <span className="hidden text-base text-ink-soft md:inline">Search…</span>
        <kbd className="hidden items-center gap-0.5 rounded-md border-2 border-ink/20 bg-cream px-1.5 py-0.5 font-mono text-[0.68rem] font-bold text-ink-soft lg:inline-flex">
          <Command className="h-3 w-3" />K
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]">
          <button
            type="button"
            aria-label="Close search"
            className="absolute inset-0 cursor-default bg-ink/45 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search OMIX Help"
            className="animate-pop-in relative w-full max-w-2xl overflow-hidden rounded-[22px] border-[3px] border-ink bg-paper shadow-hard-xl"
          >
            <div className="flex items-center gap-3 border-b-[3px] border-ink bg-card px-4">
              <Search className="h-6 w-6 shrink-0 text-accent" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(-1);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search guides, topics and products…"
                className="h-16 flex-1 border-0 bg-transparent text-lg shadow-none focus:ring-0"
                aria-label="Search help articles"
                aria-controls="palette-listbox"
                aria-activedescendant={active >= 0 ? `palette-opt-${active}` : undefined}
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink/20 hover:bg-cream"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div id="palette-listbox">
              {query.trim().length < 2 ? (
                <div className="px-6 py-8 text-center">
                  <p className="font-serif text-xl font-bold text-ink">Find the right page, fast.</p>
                  <p className="mt-1 text-ink-soft">
                    Try “M-Pesa”, “voice notes”, “CSV import” or “custom domain”.
                  </p>
                </div>
              ) : loading ? (
                <div className="flex items-center justify-center gap-3 px-6 py-10 text-ink-soft">
                  <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-ink/20 border-t-accent" />
                  Searching the manual…
                </div>
              ) : items.length === 0 ? (
                <div className="px-6 py-10 text-center">
                  <p className="font-serif text-xl font-bold">No matches for “{query}”.</p>
                  <p className="mt-1 text-ink-soft">Try a shorter word, or browse all guides.</p>
                  <button
                    type="button"
                    onClick={() => go()}
                    className="btn-base btn-primary-hand mt-5 text-base"
                  >
                    Search all results
                  </button>
                </div>
              ) : (
                <SuggestionRows
                  items={items}
                  active={active}
                  onPick={go}
                  onHover={setActive}
                  idPrefix="palette"
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t-2 border-dashed border-ink/25 bg-cream px-4 py-2.5 text-xs text-ink-soft">
              <span className="hidden items-center gap-1.5 sm:flex">
                <kbd className="rounded border-2 border-ink/20 bg-card px-1.5 py-0.5 font-mono">↑↓</kbd>
                navigate
                <kbd className="ml-2 rounded border-2 border-ink/20 bg-card px-1.5 py-0.5 font-mono">↵</kbd>
                open
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="sparkles" className="h-3.5 w-3.5" /> OMIX Help search
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------- Hero inline search ---------------- */

export function HeroSearch({ popular }: { popular: { label: string; q: string }[] }) {
  const [query, setQuery] = React.useState('');
  const [focused, setFocused] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const { items, loading } = useSuggestions(query);
  const router = useRouter();
  const boxRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const submit = (q?: string) => {
    const value = (q ?? query).trim();
    if (!value) return;
    setFocused(false);
    router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  const pick = (s: Suggestion) => {
    setFocused(false);
    router.push(s.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (items.length ? (i + 1) % items.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (items.length ? (i - 1 + items.length) % items.length : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (active >= 0 && items[active]) pick(items[active]);
      else submit();
    } else if (e.key === 'Escape') {
      setFocused(false);
    }
  };

  const showPanel = focused && query.trim().length >= 2;

  return (
    <div ref={boxRef} className="relative mx-auto w-full max-w-2xl">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="relative"
      >
        <Search className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-ink" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(-1);
          }}
          onFocus={() => setFocused(true)}
          onKeyDown={onKeyDown}
          placeholder="Search guides, e.g. “M-Pesa”…"
          aria-label="Search the OMIX help center"
          aria-autocomplete="list"
          aria-controls="hero-suggestions"
          className="h-[68px] w-full rounded-[28px] border-[3px] border-ink bg-card pl-14 pr-32 text-lg shadow-hard-md transition-shadow placeholder:text-ink-faint focus:shadow-hard-lg focus:ring-0 sm:h-[72px] sm:pr-36"
        />
        <button
          type="submit"
          className="btn-base btn-accent-hand absolute right-2.5 top-1/2 h-12 -translate-y-1/2 px-5 text-base sm:right-3 sm:h-14 sm:px-7"
        >
          Search
        </button>
      </form>

      {showPanel && (
        <div
          id="hero-suggestions"
          className="animate-slide-down absolute left-0 right-0 top-[calc(100%+10px)] z-40 overflow-hidden rounded-[22px] border-[3px] border-ink bg-card shadow-hard-lg"
        >
          {loading ? (
            <div className="flex items-center gap-3 px-5 py-6 text-ink-soft">
              <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-ink/20 border-t-accent" />
              Finding guides…
            </div>
          ) : items.length === 0 ? (
            <div className="px-5 py-6 text-center text-ink-soft">
              No quick matches — press Enter to search every guide.
            </div>
          ) : (
            <SuggestionRows items={items} active={active} onPick={pick} onHover={setActive} idPrefix="hero" />
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <span className="font-serif text-base font-bold text-ink-soft">Popular:</span>
        {popular.map((term) => (
          <button
            key={term.label}
            type="button"
            onClick={() => submit(term.q)}
            className="tag tag-soft cursor-pointer text-[0.82rem] transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-postit hover:shadow-hard-sm"
          >
            {term.label}
          </button>
        ))}
      </div>
    </div>
  );
}
