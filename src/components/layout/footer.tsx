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
    <footer className="border-t-2 border-border bg-background noise-overlay">
      <div className="container-homepage py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-1 lg:col-span-2 reveal">
            <Link href="/" className="flex items-center gap-3 mb-6" aria-label="OMIX Help Home">
              <div className="w-10 h-10 wobbly-md bg-foreground flex items-center justify-center border-2 border-border">
                <svg className="h-6 w-6" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="M8 12h16M8 16h12M8 20h8" stroke="var(--color-accent-foreground)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-foreground">OMIX Help</span>
            </Link>
            <p className="text-base text-foreground leading-[1.7] max-w-xs">
              Find guides, answers and resources to help you get the most out of OMIX products.
            </p>
          </div>

          <nav aria-label="Products" className="reveal">
            <h3 className="text-sm font-serif font-bold uppercase tracking-[0.1em] text-foreground mb-4">Products</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-base text-foreground hover:text-accent transition-colors flex items-center gap-2 wobbly-md border-2 border-transparent hover:border-accent px-3 py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help Center" className="reveal">
            <h3 className="text-sm font-serif font-bold uppercase tracking-[0.1em] text-foreground mb-4">Help Center</h3>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-base text-foreground hover:text-accent transition-colors flex items-center gap-2 wobbly-md border-2 border-transparent hover:border-accent px-3 py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="reveal">
            <h3 className="text-sm font-serif font-bold uppercase tracking-[0.1em] text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-base text-foreground hover:text-accent transition-colors flex items-center gap-2 wobbly-md border-2 border-transparent hover:border-accent px-3 py-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 pt-8 border-t-2 border-border flex flex-col md:flex-row items-center justify-between gap-4 reveal">
          <p className="text-base text-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
            &copy; {currentYear} OMIX Digital Solutions
          </p>
          <div className="flex items-center gap-4 text-base text-foreground">
            <span>OMIX Digital Solutions</span>
            <span aria-hidden="true">·</span>
            <span>Help Centre</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
