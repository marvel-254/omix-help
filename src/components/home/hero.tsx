'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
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
    <section className="relative pt-16 sm:pt-24 lg:pt-32 pb-8 sm:pb-12" aria-labelledby="hero-heading">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(247,246,243,0.8) 0%, transparent 70%)',
        }}
      />
      <div className="container-homepage">
        <div className="max-w-3xl mx-auto text-center">
          <h1
            id="hero-heading"
            className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] text-foreground mb-5 leading-[1.1] font-serif text-balance"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            How can we help you?
          </h1>
          <p className="text-lg sm:text-xl text-text-muted mb-10 max-w-2xl mx-auto leading-[1.6]">
            Find guides, answers and resources to help you get the most out of OMIX products.
          </p>

          <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto" role="search">
            <div className="relative">
              <Search
                className={`absolute left-4 top-1/2 -translate-y-1/2 ${iconSize.md} text-text-muted`}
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
                className="pl-12 pr-14 h-14 text-lg bg-surface border border-border rounded-[var(--radius-input)] shadow-none focus:border-foreground"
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
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 text-text-muted hover:text-foreground"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  <X className={iconSize.sm} />
                </Button>
              )}
              <Button
                type="submit"
                variant="primary"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-[var(--radius-input)]"
                aria-label="Search"
              >
                <Search className={iconSize.md} aria-hidden="true" />
              </Button>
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

          <div className="mt-8 flex items-center justify-center gap-3 text-sm">
            <span className="text-text-muted">Popular</span>
            <span className="text-text-muted">·</span>
            <span className="text-foreground font-medium">Getting started</span>
            <span className="text-text-muted">·</span>
            <span className="text-foreground font-medium">Billing</span>
            <span className="text-text-muted">·</span>
            <span className="text-foreground font-medium">Account security</span>
            <span className="text-text-muted">·</span>
            <span className="text-foreground font-medium">API integration</span>
          </div>
        </div>
      </div>
    </section>
  );
}