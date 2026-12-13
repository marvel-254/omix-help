'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { iconSize } from '@/lib/icons';
import { Search, X, Command, Keyboard, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';

interface SearchSuggestion {
  id: string;
  title: string;
  type: 'article' | 'category' | 'product';
  slug: string;
  product?: string;
}

export function HeaderSearch() {
  const [query, setQuery] = React.useState('');
  const [suggestions, setSuggestions] = React.useState<SearchSuggestion[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(-1);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const searchParams = useSearchParams();

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 100);
        return;
      }

      if (!isOpen || suggestions.length === 0) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % suggestions.length);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedIndex >= 0 && suggestions[selectedIndex]) {
            window.location.href = `/articles/${suggestions[selectedIndex].slug}`;
            closeSearch();
          } else if (query.trim()) {
            window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
            closeSearch();
          }
          break;
        case 'Escape':
          closeSearch();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, suggestions, selectedIndex, query]);

  const handleSearch = async (value: string) => {
    setQuery(value);
    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await fetch(`/api/search/suggestions?q=${encodeURIComponent(value)}`);
      if (response.ok) {
        const data = await response.json();
        setSuggestions(data.suggestions || []);
        setSelectedIndex(-1);
      }
    } catch {
      setSuggestions([]);
    }
  };

  const closeSearch = () => {
    setIsOpen(false);
    setQuery('');
    setSuggestions([]);
    setSelectedIndex(-1);
    inputRef.current?.blur();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
      closeSearch();
    }
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    inputRef.current?.focus();
  };

  return (
    <div className="relative">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-10 w-10 rounded-full text-text-muted hover:text-foreground hover:bg-surface transition-colors"
        onClick={() => { setIsOpen(true); setTimeout(() => inputRef.current?.focus(), 100); }}
        aria-label="Search (⌘K)"
        aria-expanded={isOpen}
      >
        <Search className={iconSize.md} aria-hidden="true" />
        <span className="sr-only">Search (⌘K)</span>
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={closeSearch} />
      )}

      {isOpen && (
        <div className="fixed left-1/2 top-20 z-[60] w-full max-w-2xl -translate-x-1/2 animate-slide-down">
          <div className="bg-surface border border-border rounded-[var(--radius-card)] shadow-lg overflow-hidden">
            <form onSubmit={handleSubmit} className="relative">
              <div className="relative">
                <Search className={`absolute left-5 top-1/2 -translate-y-1/2 ${iconSize.lg} text-text-muted`} aria-hidden="true" />
                <Input
                  ref={inputRef}
                  type="search"
                  placeholder="Search articles, guides, and documentation..."
                  value={query}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => setIsOpen(true)}
                  onBlur={() => setTimeout(() => setIsOpen(false), 200)}
                  className="pl-14 pr-16 h-14 text-lg bg-surface border-none shadow-none focus:outline-none"
                  aria-label="Search help articles"
                  aria-autocomplete="list"
                  aria-controls="header-search-suggestions"
                  autoComplete="off"
                  autoFocus
                />
                {query && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-16 top-1/2 -translate-y-1/2 h-10 w-10 text-text-muted hover:text-foreground rounded-full"
                    onClick={clearSearch}
                    aria-label="Clear search"
                  >
                    <X className={iconSize.sm} />
                  </Button>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full"
                  aria-label="Search"
                >
                  <Search className={iconSize.md} aria-hidden="true" />
                </Button>
              </div>

              {suggestions.length > 0 && (
                <ul
                  id="header-search-suggestions"
                  className="bg-surface border-t border-border max-h-96 overflow-y-auto"
                  role="listbox"
                >
                  {suggestions.map((suggestion, index) => (
                    <li
                      key={suggestion.id}
                      className={`px-4 py-3 hover:bg-canvas-warm transition-colors cursor-pointer flex items-center gap-3 ${
                        index === selectedIndex ? 'bg-canvas-warm' : ''
                      }`}
                      role="option"
                      aria-selected={index === selectedIndex}
                      onClick={() => { window.location.href = `/articles/${suggestion.slug}`; closeSearch(); }}
                    >
                      <span className="text-sm font-medium text-foreground">{suggestion.title}</span>
                      <span className="text-xs text-text-muted capitalize">{suggestion.type}</span>
                      {suggestion.product && (
                        <span className="tag tag-blue text-xs ml-auto">{suggestion.product}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {!suggestions.length && query.length >= 2 && (
                <div className="px-4 py-6 text-center text-text-muted">
                  <p className="text-sm">No results for "<span className="font-medium">{query}</span>"</p>
                  <Button
                    type="submit"
                    variant="ghost"
                    size="sm"
                    className="mt-2"
                  >
                    Search all articles
                    <ChevronRight className={`${iconSize.xs} ml-1`} aria-hidden="true" />
                  </Button>
                </div>
              )}
            </form>

            <div className="px-4 py-3 border-t border-border text-center">
              <kbd className="font-mono text-xs text-text-muted px-2 py-1 rounded bg-canvas-warm border border-border">
                <Command className={`${iconSize.xs} inline mr-1`} aria-hidden="true" />
                K to open search
              </kbd>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SearchShortcutHint() {
  return (
    <kbd className="hidden md:inline-flex font-mono text-xs text-text-muted px-2 py-1 rounded bg-canvas-warm border border-border items-center gap-1.5">
      <Command className={iconSize.xs} aria-hidden="true" />
      <span>K</span>
      <span className="text-[10px] text-text-muted/50">Search</span>
    </kbd>
  );
}