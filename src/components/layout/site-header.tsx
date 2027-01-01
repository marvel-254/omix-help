'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS, SITE } from '@/content/site';
import { Logo } from '@/components/brand/art';
import { HeaderSearchButton } from '@/components/search/search';
import { WhatsAppIcon } from '@/components/brand/icon';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  // Close the mobile menu on navigation.
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape and lock scroll while open.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-[70] border-b-[3px] border-ink bg-paper/90 backdrop-blur-md">
      <div className="container-x">
        <div className="flex h-[var(--header-height)] items-center justify-between gap-3">
          <Link href="/" aria-label="OMIX Help — home" className="shrink-0 rounded-lg">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-lg px-3.5 py-2 text-[1.12rem] transition-colors',
                    active ? 'font-bold text-accent' : 'text-ink hover:text-accent',
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      'absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-accent transition-transform duration-300 [transform-origin:left]',
                      active ? 'scale-x-100' : 'scale-x-0',
                    )}
                    aria-hidden
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <HeaderSearchButton />
            <Link
              href="/contact"
              className="btn-base btn-ink-hand hidden h-11 min-h-0 px-5 py-0 text-base sm:inline-flex"
            >
              Get help
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl border-[2.5px] border-ink bg-card shadow-hard-sm transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      {open && (
        <div id="mobile-nav" className="animate-slide-down absolute inset-x-0 top-full border-b-[3px] border-ink bg-paper shadow-hard-lg lg:hidden">
          <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-5">
            {NAV_LINKS.map((item, i) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center justify-between rounded-2xl border-2 px-4 py-3 font-serif text-2xl font-bold transition-all',
                    active
                      ? 'border-ink bg-accent text-white shadow-hard-sm'
                      : 'border-transparent text-ink hover:border-ink hover:bg-cream',
                  )}
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  {item.label}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Link href="/contact" className="btn-base btn-ink-hand w-full">
                Contact
              </Link>
              <a
                href={`https://wa.me/${SITE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-primary-hand w-full"
              >
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
