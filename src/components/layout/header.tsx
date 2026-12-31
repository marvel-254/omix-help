'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sun, Moon } from 'lucide-react';
import { HeaderSearch } from '@/components/layout/header-search';
import { iconSize } from '@/lib/icons';

export function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = React.useState<'light' | 'dark' | 'system'>('system');
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const stored = localStorage.getItem('theme') as 'light' | 'dark' | 'system' | null;
    if (stored) {
      setTheme(stored);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('system');
    }
  }, []);

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const navigation = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/categories', label: 'Categories' },
    { href: '/contact', label: 'Contact' },
  ];

  const hamburgerLines = (
    <div className="relative w-5 h-5" aria-hidden="true">
      <span className={`absolute left-0 top-[5px] block h-[3px] w-5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'top-[9px] rotate-45' : ''}`} />
      <span className={`absolute left-0 top-[9px] block h-[3px] w-5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
      <span className={`absolute left-0 top-[13px] block h-[3px] w-5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'top-[9px] -rotate-45' : ''}`} />
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-border bg-background shadow-hard">
      <div className="container-homepage">
        <div className="flex items-center justify-between h-[var(--header-height)]">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 group" aria-label="OMIX Help Home">
              <div className="w-10 h-10 wobbly-md bg-foreground flex items-center justify-center transition-transform duration-100 group-hover:scale-105 active:scale-95 border-2 border-border">
                <svg className="h-5 w-5" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="M8 12h16M8 16h12M8 20h8" stroke="var(--color-accent-foreground)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight text-foreground">OMIX Help</span>
            </Link>

            <nav className="hidden md:flex items-center gap-2" aria-label="Main navigation">
              {navigation.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 text-lg font-sans transition-all duration-100 relative ${
                      isActive
                        ? 'text-accent font-bold'
                        : 'text-foreground hover:text-accent'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-100 group-hover:w-full">{item.label}</span>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <HeaderSearch />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10" aria-label="Theme selector">
                  <Sun className={`${iconSize.md} rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0`} />
                  <Moon className={`absolute ${iconSize.md} rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100`} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40 dropdown-menu">
                <DropdownMenuItem onClick={() => setTheme('light')} className="dropdown-item">
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')} className="dropdown-item">
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('system')} className="dropdown-item">
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/contact">
              <Button size="sm" variant="primary">Contact</Button>
            </Link>

            <button
              className="md:hidden relative p-2 wobbly-md hover:bg-muted transition-colors border-2 border-border"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              {hamburgerLines}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav id="mobile-menu" className="md:hidden py-4 border-t-2 border-border animate-slide-down" aria-label="Mobile navigation">
            <div className="flex flex-col gap-2">
              {navigation.map((item, i) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2.5 text-lg font-sans wobbly-md transition-all duration-100 border-2 border-transparent ${
                      isActive
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-border text-foreground hover:bg-muted hover:border-accent'
                    }`}
                    style={{ transitionDelay: `${i * 50}ms` }}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-2 mt-2 border-t-2 border-border">
                <Link
                  href="/contact"
                  className="px-3 py-2.5 text-lg font-sans text-foreground hover:text-accent transition-colors wobbly-md border-2 border-transparent"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
