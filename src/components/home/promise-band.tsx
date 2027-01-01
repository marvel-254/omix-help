import Link from 'next/link';
import { Search, ListChecks, LifeBuoy, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';

const STEPS = [
  {
    icon: Search,
    title: 'Search the manual',
    body: 'Use the ⌘K search or pick your product and topic. Every guide is written around real screens.',
  },
  {
    icon: ListChecks,
    title: 'Follow the steps',
    body: 'Numbered actions, tables and callouts tell you exactly what to tap, type or choose — including gotchas.',
  },
  {
    icon: LifeBuoy,
    title: 'Still stuck? Talk to us',
    body: 'WhatsApp or email a real person with your product and error. We usually reply within one business day.',
  },
];

export function PromiseBand() {
  return (
    <section className="ink-band relative overflow-hidden py-20 lg:py-24" aria-labelledby="promise-heading">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-blue/30 blur-2xl"
      />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow eyebrow-sun">How it works</span>
          <h2 id="promise-heading" className="mt-4 text-[2.2rem] font-bold leading-[1.08] text-paper sm:text-[3.2rem]">
            From “what do I do?” to “done” in three steps.
          </h2>
        </Reveal>

        <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} index={i}>
              <div className="group relative h-full rounded-[26px] border-[3px] border-paper/85 bg-paper p-7 text-ink shadow-[8px_8px_0_0_rgba(253,251,247,0.18)] transition-transform duration-300 hover:-translate-y-1.5">
                <span
                  aria-hidden
                  className="absolute -top-5 left-6 grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-sun font-serif text-xl font-bold shadow-hard-sm"
                >
                  {i + 1}
                </span>
                <span className="mb-4 mt-3 grid h-14 w-14 place-items-center rounded-2xl border-[2.5px] border-ink bg-cream shadow-hard-sm">
                  <step.icon className="h-7 w-7 text-accent" strokeWidth={2.2} />
                </span>
                <h3 className="font-serif text-[1.6rem] font-bold leading-tight">{step.title}</h3>
                <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/articles" className="btn-base btn-accent-hand w-full text-lg sm:w-auto">
            <Search className="h-5 w-5" /> Browse the guides
          </Link>
          <Link
            href="/contact"
            className="btn-base w-full border-[3px] border-paper bg-transparent text-lg text-paper shadow-[4px_4px_0_0_rgba(253,251,247,0.35)] hover:bg-paper hover:text-ink sm:w-auto"
          >
            Contact support <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
