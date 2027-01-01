import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { SITE } from '@/content/site';
import { Breadcrumbs } from '@/components/content/breadcrumbs';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How OMIX Help handles the information you share when reading guides or contacting support.',
  alternates: { canonical: '/privacy' },
};

const SECTIONS = [
  {
    title: 'The short version',
    body: [
      'OMIX Help is a public documentation site. You can read every guide without an account, and we do not run advertising trackers or sell data.',
      'We only receive personal information when you choose to send it to us — through the contact form, WhatsApp or email.',
    ],
  },
  {
    title: 'Information you give us',
    body: [
      'When you contact support we receive your name, email address, the product and issue type you select, your message, and any details you include such as device info or screenshots. We use it solely to answer your request and improve the documentation.',
      'Our contact form is delivered through Formspree. Formspree processes the submission on our behalf and stores it under its own security and retention terms.',
    ],
  },
  {
    title: 'Local preferences on this device',
    body: [
      'Helpful feedback (“was this guide useful?”) and search history preferences are stored in your browser’s localStorage. They never leave your device and can be cleared at any time from your browser settings.',
    ],
  },
  {
    title: 'Server logs and analytics',
    body: [
      'Our hosting provider records standard technical logs (IP address, browser user-agent, requested URL, timestamp) for security and reliability. We do not build profiles from these logs.',
    ],
  },
  {
    title: 'Retention and your rights',
    body: [
      'Support conversations are kept only as long as needed to resolve the issue and for a reasonable follow-up period. You can ask us to correct or delete information you sent us by emailing ' + SITE.supportEmail + ' from the address you used.',
    ],
  },
  {
    title: 'Changes to this policy',
    body: [
      'If this policy changes in a meaningful way we will update the date below. Continued use of the site after an update means you accept the revised policy.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="section-spacing">
      <div className="container-x max-w-4xl">
        <Breadcrumbs items={[{ label: 'Privacy policy' }]} />
        <span className="eyebrow">
          <ShieldCheck className="h-3.5 w-3.5" /> Legal
        </span>
        <h1 className="mt-4 text-[2.4rem] font-bold leading-[1.04] tracking-[-0.03em] sm:text-[3.4rem]">
          Privacy policy
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Last updated 1 January 2027. This policy explains what OMIX Help collects and how it is
          used.
        </p>

        <div className="mt-10 space-y-6">
          {SECTIONS.map((section, i) => (
            <section
              key={section.title}
              className="rounded-[24px] border-[2.5px] border-ink bg-card p-6 shadow-hard-sm sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-postit font-serif text-lg font-bold shadow-hard-sm">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h2 className="font-serif text-[1.6rem] font-bold leading-tight">
                    {section.title}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-[24px] border-[3px] border-dashed border-ink/40 bg-cream p-6">
          <p className="text-lg leading-relaxed">
            Questions about this policy? Email{' '}
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="font-bold text-blue-deep underline decoration-2 underline-offset-2"
            >
              {SITE.supportEmail}
            </a>{' '}
            or read our{' '}
            <Link href="/terms" className="font-bold text-blue-deep underline decoration-2 underline-offset-2">
              terms of service
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
