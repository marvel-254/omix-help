'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';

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
    <section className="py-16 sm:py-24 lg:py-32" aria-labelledby="hero-heading">
      <div className="container-homepage">
        <div className="max-w-3xl mx-auto text-center">
          <h1 id="hero-heading" className="text-[40px] sm:text-[48px] font-semibold tracking-tight text-foreground mb-6">
            How can we help you?
          </h1>
          <p className="text-lg sm:text-xl text-secondary mb-10 max-w-2xl mx-auto">
            Find guides, answers and resources to help you get the most out of OMIX products.
          </p>

          <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto" role="search">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" aria-hidden="true" />
              <Input
                ref={inputRef}
                type="search"
                placeholder="Search articles, guides, and documentation..."
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                className="pl-12 pr-14 h-14 text-lg bg-surface-primary border-border shadow-sm"
                aria-label="Search help articles"
                aria-autocomplete="list"
                aria-controls="search-suggestions"
                aria-expanded={suggestions.length > 0}
                autoComplete="off"
              />
              {query && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 text-muted-foreground hover:text-foreground"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
              <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 bg-accent-primary hover:bg-accent-primary/90" aria-label="Search">
                <Search className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>

            {suggestions.length > 0 && isFocused && (
              <ul
                id="search-suggestions"
                className="absolute top-full left-0 right-0 mt-2 bg-surface-primary border border-border rounded-[var(--radius-card)] shadow-lg overflow-hidden z-50 max-h-96 overflow-y-auto"
                role="listbox"
              >
                {suggestions.map((suggestion, index) => (
                  <li
                    key={suggestion.id}
                    className={`px-4 py-3 hover:bg-secondary transition-colors cursor-pointer flex items-center gap-3 ${
                      index === selectedIndex ? 'bg-secondary' : ''
                    }`}
                    role="option"
                    aria-selected={index === selectedIndex}
                    onClick={() => window.location.href = `/articles/${suggestion.slug}`}
                  >
                    <span className="text-sm font-medium text-foreground">{suggestion.title}</span>
                    <span className="text-xs text-muted-foreground capitalize">{suggestion.type}</span>
                  </li>
                ))}
              </ul>
            )}
          </form>

          <p className="mt-6 text-sm text-muted-foreground">
            Popular: <span className="text-foreground font-medium">Getting started</span>, <span className="text-foreground font-medium">Billing</span>, <span className="text-foreground font-medium">Account security</span>, <span className="text-foreground font-medium">API integration</span>
          </p>
        </div>
      </div>
    </section>
  );
}