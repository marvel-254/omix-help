'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { iconSize } from '@/lib/icons';

interface SearchSuggestion {
  id: string;
  title: string;
  type: 'article' | 'category' | 'product';
  slug: string;
}

export function Hero() {
  const [query, setQuery] = React.useState('');
  const [suggestions, setSuggestions] = React.useState<SearchSuggestion[]>([]);
  const [isFocused, setIsFocused] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(-1);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFocused || suggestions.length === 0) return;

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
          } else if (query.trim()) {
            window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
          }
          break;
        case 'Escape':
          setSuggestions([]);
          inputRef.current?.blur();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFocused, suggestions, selectedIndex, query]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
    }
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    inputRef.current?.focus();
  };

  return (
    <section className="relative pt-20 sm:pt-32 lg:pt-40 pb-10 sm:pb-16 noise-overlay" aria-labelledby="hero-heading">
      <div aria-hidden="true" className="ambient-gradient" />
      <div className="container-homepage">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal index={0}><div className="eyebrow">OMIX Help Center</div></Reveal>
          <Reveal index={1}>
            <h1
              id="hero-heading"
              className="text-[52px] sm:text-[64px] lg:text-[72px] font-medium tracking-[-0.04em] text-foreground mb-6 leading-[1.05] font-serif text-balance"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              How can we help you?
            </h1>
          </Reveal>
          <Reveal index={2}>
            <p className="text-lg sm:text-xl text-text-muted mb-12 max-w-2xl mx-auto leading-[1.6] text-pretty">
              Find guides, answers and resources to help you get the most out of OMIX products.
            </p>
          </Reveal>

          <Reveal index={3}>
            <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto" role="search">
            <div className="input-shell relative">
              <div className="relative">
                <Search
                  className={`absolute left-5 top-1/2 -translate-y-1/2 ${iconSize.lg} text-text-muted`}
                  aria-hidden="true"
                />
                <Input
                  ref={inputRef}
                  type="search"
                  placeholder="Search articles, guides, and documentation..."
                  value={query}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                  className="pl-14 pr-16 h-16 text-lg bg-surface border-none shadow-none focus:outline-none"
                  aria-label="Search help articles"
                  aria-autocomplete="list"
                  aria-controls="search-suggestions"
                  autoComplete="off"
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full"
                  aria-label="Search"
                >
                  <Search className={iconSize.md} aria-hidden="true" />
                </Button>
              </div>
            </div>

            {suggestions.length > 0 && isFocused && (
              <ul
                id="search-suggestions"
                className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-[var(--radius-card)] shadow-sm overflow-hidden z-50 max-h-96 overflow-y-auto"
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
                    onClick={() => (window.location.href = `/articles/${suggestion.slug}`)}
                  >
                    <span className="text-sm font-medium text-foreground">{suggestion.title}</span>
                    <span className="text-xs text-text-muted capitalize">{suggestion.type}</span>
                  </li>
                ))}
              </ul>
            )}
          </form>
          </Reveal>

          <Reveal index={4}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm">
              <span className="text-text-muted font-medium">Popular:</span>
            <a href="/search?q=getting+started" className="px-3 py-1.5 rounded-full bg-canvas-warm border border-border text-foreground font-medium text-xs hover:border-border-strong hover:bg-surface-muted transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]">
              Getting started
            </a>
            <a href="/search?q=billing" className="px-3 py-1.5 rounded-full bg-canvas-warm border border-border text-foreground font-medium text-xs hover:border-border-strong hover:bg-surface-muted transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]">
              Billing
            </a>
            <a href="/search?q=account+security" className="px-3 py-1.5 rounded-full bg-canvas-warm border border-border text-foreground font-medium text-xs hover:border-border-strong hover:bg-surface-muted transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]">
              Account security
            </a>
            <a href="/search?q=API+integration" className="px-3 py-1.5 rounded-full bg-canvas-warm border border-border text-foreground font-medium text-xs hover:border-border-strong hover:bg-surface-muted transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]">
              API integration
            </a>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}