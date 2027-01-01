import Link from 'next/link';
import { ArrowRight, Clock, MessageCircle } from 'lucide-react';
import { FAQS, SUPPORT_CHANNELS, SITE } from '@/content/site';
import { FaqAccordion } from '@/components/content/faq-accordion';
import { Icon, WhatsAppIcon } from '@/components/brand/icon';
import { Reveal } from '@/components/ui/reveal';

export function FaqContactSplit() {
  return (
    <section className="section" aria-labelledby="faq-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Contact panel */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[28px] border-[3px] border-ink bg-ink p-7 text-paper shadow-hard-lg sm:p-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/25 blur-2xl"
                />
                <span className="eyebrow eyebrow-sun relative">
                  <MessageCircle className="h-3.5 w-3.5" /> Human help
                </span>
                <h2 id="faq-heading" className="relative mt-4 font-serif text-[2.3rem] font-bold leading-[1.05] sm:text-[3rem]">
                  Still stuck? <span className="text-sun">Talk to us.</span>
                </h2>
                <p className="relative mt-4 text-lg leading-relaxed text-paper/80">
                  Guides cover the common path; real setups are messier. Reach the OMIX team with
                  your product, device and what you tried — we usually reply within one business day.
                </p>

                <div className="relative mt-8 space-y-3">
                  {SUPPORT_CHANNELS.map((channel) => {
                    const inner = (
                      <>
                        <span
                          className={`grid h-13 w-13 shrink-0 place-items-center rounded-2xl border-2 border-ink p-3 shadow-hard-sm ${
                            channel.tone === 'leaf'
                              ? 'bg-leaf text-white'
                              : channel.tone === 'blue'
                                ? 'bg-blue text-white'
                                : 'bg-accent text-white'
                          }`}
                          style={{ width: '3.25rem', height: '3.25rem' }}
                        >
                          {channel.icon === 'whatsapp' ? (
                            <WhatsAppIcon className="h-6 w-6" />
                          ) : (
                            <Icon name={channel.icon} className="h-6 w-6" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-xl font-bold leading-tight">
                            {channel.label}
                          </span>
                          <span className="block truncate text-paper/85">{channel.value}</span>
                          <span className="block text-sm text-paper/55">{channel.hint}</span>
                        </span>
                        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                      </>
                    );
                    const cls =
                      'group flex w-full items-center gap-4 rounded-2xl border-2 border-paper/25 bg-paper/[0.06] p-4 text-left transition-all hover:border-paper hover:bg-paper hover:text-ink';
                    return channel.external ? (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cls}
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link key={channel.id} href={channel.href} className={cls}>
                        {inner}
                      </Link>
                    );
                  })}
                </div>

                <p className="relative mt-6 flex items-center gap-2 text-sm text-paper/60">
                  <Clock className="h-4 w-4" /> {SITE.supportEmail} · {SITE.region}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="eyebrow">Quick answers</span>
            <h2 className="mt-4 text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[2.9rem]">
              Frequently asked, <span className="squiggle">actually answered.</span>
            </h2>
          </Reveal>
          <Reveal index={1} className="mt-8">
            <FaqAccordion items={FAQS.slice(0, 6)} />
          </Reveal>
          <Reveal index={2}>
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border-[2.5px] border-dashed border-ink/35 bg-cream p-6 sm:flex-row sm:items-center">
              <p className="text-lg font-bold">
                Need the full list or a specific issue? The contact form routes it to the right person.
              </p>
              <Link href="/contact" className="btn-base btn-accent-hand shrink-0">
                Open contact <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
