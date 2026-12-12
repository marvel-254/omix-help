import Link from 'next/link';
import { iconSize } from '@/lib/icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { href: '/products/aide', label: 'Aide' },
      { href: '/products/bro', label: 'Bro' },
      { href: '/products/omix-websites', label: 'OMIX Websites' },
    ],
    help: [
      { href: '/categories/getting-started', label: 'Getting Started' },
      { href: '/categories/account-security', label: 'Account & Security' },
      { href: '/categories/billing', label: 'Billing & Subscriptions' },
      { href: '/contact', label: 'Contact Support' },
    ],
    company: [
      { href: 'https://omixsystems.store', label: 'Main Website', external: true },
      { href: 'https://status.omixsystems.store', label: 'Status Page', external: true },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
    ],
  };

  return (
    <footer className="border-t border-border bg-canvas-warm noise-overlay">
      <div className="container-homepage py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-1 lg:col-span-2 reveal">
            <Link href="/" className="flex items-center gap-3 mb-6" aria-label="OMIX Help Home">
              <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center">
                <svg className="h-6 w-6" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="M8 12h16M8 16h12M8 20h8" stroke="var(--color-accent-foreground)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-semibold text-lg tracking-tight text-foreground">OMIX Help</span>
            </Link>
            <p className="text-sm text-text-muted leading-[1.7] max-w-xs">
              Find guides, answers and resources to help you get the most out of OMIX products.
            </p>
          </div>

          <nav aria-label="Products" className="reveal">
            <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-text-muted mb-5">Products</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 hover:text-foreground transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-text-muted/30 opacity-0 transition-opacity group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help Center" className="reveal">
            <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-text-muted mb-5">Help Center</h3>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 hover:text-foreground transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-text-muted/30 opacity-0 transition-opacity group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="reveal">
            <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-text-muted mb-5">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-sm text-foreground/70 hover:text-foreground transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-text-muted/30 opacity-0 transition-opacity group-hover:opacity-100" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 reveal">
          <p className="text-xs text-text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
            &copy; {currentYear} OMIX Digital Solutions
          </p>
          <div className="flex items-center gap-4 text-xs text-text-muted">
            <span>OMIX Digital Solutions</span>
            <span aria-hidden="true">·</span>
            <span>Help Centre</span>
          </div>
        </div>
      </div>
    </footer>
  );
}