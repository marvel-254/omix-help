import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import { SITE } from '@/content/site';
import { Breadcrumbs } from '@/components/content/breadcrumbs';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms for using the OMIX Help Center, its guides and its support channels.',
  alternates: { canonical: '/terms' },
};

const TERMS = [
  {
    title: 'Using this site',
    body: 'OMIX Help is provided free of charge as a reference for the OMIX product family. You may read, share and link to the guides for personal or internal business use.',
  },
  {
    title: 'Accuracy of guides',
    body: 'We work hard to keep guides accurate and current, but software changes quickly. Features, prices and screens shown here may differ slightly from your live app. The guide’s “last updated” date shows when it was last reviewed.',
  },
  {
    title: 'Your responsibilities',
    body: 'Do not misuse the site, attempt to disrupt it, scrape it at abusive rates, or submit false or harmful content through the support channels. You are responsible for keeping your device and account credentials secure.',
  },
  {
    title: 'Support and third-party services',
    body: 'Support is provided on a reasonable-effort basis by the OMIX team. Links to third-party sites, app stores, payment providers or DNS registrars are provided for convenience; their own terms apply.',
  },
  {
    title: 'Intellectual property',
    body: 'The OMIX name, logos, product screenshots and written guides are owned by OMIX Digital Solutions and may not be resold or republished as your own without written permission.',
  },
  {
    title: 'Limitation of liability',
    body: 'The site is provided “as is”. To the fullest extent permitted by law, OMIX Digital Solutions is not liable for loss of data, lost profits or business interruption arising from reliance on the guides. Always keep backups of your business data.',
  },
  {
    title: 'Changes to these terms',
    body: 'We may update these terms as the products evolve. The date below shows when they were last revised.',
  },
];

export default function TermsPage() {
  return (
    <div className="section-spacing">
      <div className="container-x max-w-4xl">
        <Breadcrumbs items={[{ label: 'Terms of service' }]} />
        <span className="eyebrow">
          <FileText className="h-3.5 w-3.5" /> Legal
        </span>
        <h1 className="mt-4 text-[2.4rem] font-bold leading-[1.04] tracking-[-0.03em] sm:text-[3.4rem]">
          Terms of service
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Last updated 1 January 2027. These terms cover this Help Center website and its support
          channels.
        </p>

        <div className="mt-10 space-y-6">
          {TERMS.map((term, i) => (
            <section
              key={term.title}
              className="rounded-[24px] border-[2.5px] border-ink bg-card p-6 shadow-hard-sm sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-blue-soft font-serif text-lg font-bold shadow-hard-sm">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h2 className="font-serif text-[1.6rem] font-bold leading-tight">{term.title}</h2>
                  <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">{term.body}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-[24px] border-[3px] border-dashed border-ink/40 bg-cream p-6">
          <p className="text-lg leading-relaxed">
            Need to reach us about these terms? Email{' '}
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="font-bold text-blue-deep underline decoration-2 underline-offset-2"
            >
              {SITE.supportEmail}
            </a>{' '}
            or see our{' '}
            <Link href="/privacy" className="font-bold text-blue-deep underline decoration-2 underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
