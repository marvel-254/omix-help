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
    <footer className="border-t border-border bg-canvas-warm">
      <div className="container-homepage py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5" aria-label="OMIX Help Home">
              <svg className={`${iconSize.lg} text-foreground`} viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="currentColor" />
                <path d="M8 12h16M8 16h12M8 20h8" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="font-medium text-base tracking-[-0.01em] text-foreground">OMIX Help</span>
            </Link>
            <p className="text-sm text-text-muted leading-[1.6] max-w-xs">
              Find guides, answers and resources to help you get the most out of OMIX products.
            </p>
          </div>

          <nav aria-label="Products">
            <h3 className="text-xs font-medium uppercase tracking-[0.05em] text-text-muted mb-4">Products</h3>
            <ul className="space-y-2.5">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help Center">
            <h3 className="text-xs font-medium uppercase tracking-[0.05em] text-text-muted mb-4">Help Center</h3>
            <ul className="space-y-2.5">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-xs font-medium uppercase tracking-[0.05em] text-text-muted mb-4">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-sm text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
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