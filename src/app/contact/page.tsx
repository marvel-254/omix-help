import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { SITE, SUPPORT_CHANNELS, SOCIAL_LINKS, FAQS } from '@/content/site';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { FaqAccordion } from '@/components/content/faq-accordion';
import { Icon, WhatsAppIcon } from '@/components/brand/icon';
import { CurvedArrow, SparkDoodle } from '@/components/brand/art';
import { Reveal } from '@/components/ui/reveal';
import { ContactFormClient } from './contact-form-client';

export const metadata: Metadata = {
  title: 'Contact Support',
  description:
    'Reach the OMIX support team by WhatsApp, email or the contact form. We reply within one business day.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Support · OMIX Help',
    description: 'Talk to a real person about Aide, Bro or OMIX Websites.',
    url: '/contact',
  },
};

const BEFORE_YOU_ASK = [
  'Which product you are using (Aide, Bro or OMIX Websites)',
  'Your device and browser, or the app version',
  'The exact error message or a screenshot',
  'What you already tried, so we do not repeat it',
];

export default function ContactPage() {
  return (
    <div>
      {/* Split hero */}
      <section className="relative overflow-hidden border-b-[3px] border-ink bg-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-postit blur-3xl"
        />
        <div className="container-x relative py-10 sm:py-14">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow">
                <MessageCircle className="h-3.5 w-3.5" /> Human help
              </span>
              <h1 className="mt-5 text-[2.7rem] font-bold leading-[1.0] tracking-[-0.035em] sm:text-[4.4rem]">
                Stuck on something?{' '}
                <span className="relative inline-block">
                  <span className="marker">Talk to us.</span>
                  <CurvedArrow className="absolute -right-16 -top-8 hidden h-12 w-20 rotate-[18deg] text-accent sm:block" />
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                Real people from the OMIX team read every message. Tell us what you were doing,
                what happened, and which product you are on — we usually reply within one business
                day.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-ink-hand text-lg"
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp {SITE.whatsappDisplay}
                </a>
                <a href={`mailto:${SITE.supportEmail}`} className="btn-base btn-primary-hand text-lg">
                  <Icon name="mail" className="h-5 w-5" /> {SITE.supportEmail}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[28px] border-[3px] border-ink bg-card p-7 shadow-hard-lg">
                <SparkDoodle className="absolute -right-5 -top-6 h-11 w-11 text-accent" />
                <span className="eyebrow eyebrow-red">Response times</span>
                <ul className="mt-5 space-y-4">
                  <li className="flex items-center gap-3 border-b-2 border-dashed border-ink/15 pb-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-leaf-soft shadow-hard-sm">
                      <WhatsAppIcon className="h-5 w-5 text-ink" />
                    </span>
                    <div>
                      <div className="font-serif text-lg font-bold leading-tight">WhatsApp</div>
                      <div className="text-sm text-ink-soft">Fastest — usually within a few hours</div>
                    </div>
                  </li>
                  <li className="flex items-center gap-3 border-b-2 border-dashed border-ink/15 pb-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-blue-soft shadow-hard-sm">
                      <Icon name="ticket" className="h-5 w-5 text-ink" />
                    </span>
                    <div>
                      <div className="font-serif text-lg font-bold leading-tight">Contact form</div>
                      <div className="text-sm text-ink-soft">Within one business day</div>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-red-soft shadow-hard-sm">
                      <Icon name="mail" className="h-5 w-5 text-ink" />
                    </span>
                    <div>
                      <div className="font-serif text-lg font-bold leading-tight">Email</div>
                      <div className="text-sm text-ink-soft">Within one business day</div>
                    </div>
                  </li>
                </ul>
                <p className="mt-5 flex items-center gap-2 text-sm text-ink-soft">
                  <Clock className="h-4 w-4" /> Monday–Saturday · {SITE.region}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form + guidance */}
      <section className="section-spacing-tight">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7 xl:col-span-8">
            <Reveal>
              <div className="rounded-[30px] border-[3px] border-ink bg-card p-6 shadow-hard-lg sm:p-9">
                <div className="mb-7">
                  <span className="eyebrow">
                    <Icon name="ticket" className="h-3.5 w-3.5" /> Contact form
                  </span>
                  <h2 className="mt-3 font-serif text-[2rem] font-bold leading-tight sm:text-[2.4rem]">
                    Send us the details
                  </h2>
                  <p className="mt-2 text-lg text-ink-soft">
                    Fields marked with <span className="font-bold text-accent">*</span> are
                    required. The more context you give, the faster we can fix it.
                  </p>
                </div>
                <ContactFormClient />
              </div>
            </Reveal>
          </div>

          {/* Guidance column */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="space-y-6">
              <Reveal>
                <div className="rounded-[26px] border-[3px] border-ink bg-postit p-6 shadow-hard">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-card shadow-hard-sm">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                    </span>
                    <h2 className="font-serif text-[1.55rem] font-bold leading-tight">
                      Include these and we’ll solve it faster
                    </h2>
                  </div>
                  <ul className="checklist mt-4 !mb-0">
                    {BEFORE_YOU_ASK.map((item) => (
                      <li key={item} className="!text-[0.98rem]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal index={1}>
                <div className="rounded-[26px] border-[3px] border-ink bg-ink p-6 text-paper shadow-hard">
                  <span className="eyebrow eyebrow-sun">
                    <ShieldCheck className="h-3.5 w-3.5" /> Try the manual first
                  </span>
                  <h2 className="mt-3 font-serif text-[1.6rem] font-bold leading-tight text-paper">
                    Most answers are one search away.
                  </h2>
                  <p className="mt-2 text-[1rem] leading-relaxed text-paper/75">
                    Our 15 guides cover setup, payments, inventory, privacy, calls, domains and
                    deployment — all written from the real apps.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link href="/search" className="btn-base btn-accent-hand text-base">
                      Search guides <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/articles"
                      className="btn-base border-paper bg-transparent text-base text-paper shadow-[4px_4px_0_0_rgba(253,251,247,0.35)] hover:bg-paper hover:text-ink"
                    >
                      Browse all
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal index={2}>
                <div className="card p-6">
                  <h2 className="font-serif text-xl font-bold">All channels</h2>
                  <div className="mt-4 space-y-2.5">
                    {SUPPORT_CHANNELS.filter((c) => c.id !== 'form').map((channel) => (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-3 rounded-xl border-2 border-ink/15 bg-cream p-3 transition-all hover:border-ink hover:bg-card hover:shadow-hard-sm"
                      >
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink p-2.5 shadow-hard-sm ${
                            channel.tone === 'leaf'
                              ? 'bg-leaf text-white'
                              : channel.tone === 'blue'
                                ? 'bg-blue text-white'
                                : 'bg-accent text-white'
                          }`}
                          style={{ width: '2.5rem', height: '2.5rem' }}
                        >
                          {channel.icon === 'whatsapp' ? (
                            <WhatsAppIcon className="h-5 w-5" />
                          ) : (
                            <Icon name={channel.icon} className="h-5 w-5" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-[1.05rem] font-bold leading-tight">
                            {channel.label}
                          </span>
                          <span className="block truncate text-sm text-ink-soft">{channel.value}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </a>
                    ))}
                  </div>
                  <div className="mt-5 border-t-2 border-dashed border-ink/15 pt-4">
                    <div className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                      Follow OMIX
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SOCIAL_LINKS.map((social) => (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.name}
                          title={social.name}
                          className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-card shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-postit"
                        >
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d={social.iconPath} />
                          </svg>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t-[3px] border-ink bg-cream">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow">Before you write</span>
            <h2 className="mt-4 text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[2.8rem]">
              Common questions, quick answers.
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Still unclear after reading? The form above reaches the same team.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={FAQS.slice(0, 5)} />
          </div>
        </div>
      </section>
    </div>
  );
}
