import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JOURNEYS } from '@/content/site';
import { Icon } from '@/components/brand/icon';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/content/section-heading';
import { cn } from '@/lib/utils';

const TONE: Record<string, { tile: string; chip: string; arrow: string; ghost: string }> = {
  red: {
    tile: 'bg-red-soft hover:bg-[#ffd9d3]',
    chip: 'bg-accent text-white',
    arrow: 'bg-accent text-white',
    ghost: 'text-accent/15',
  },
  blue: {
    tile: 'bg-blue-soft hover:bg-[#d6e4f6]',
    chip: 'bg-secondary text-white',
    arrow: 'bg-secondary text-white',
    ghost: 'text-secondary/15',
  },
  sun: {
    tile: 'bg-postit hover:bg-postit-deep',
    chip: 'bg-sun text-ink',
    arrow: 'bg-ink text-sun',
    ghost: 'text-amber/20',
  },
  ink: {
    tile: 'bg-ink text-paper hover:bg-[#1c1a17]',
    chip: 'bg-paper text-ink',
    arrow: 'bg-accent text-white',
    ghost: 'text-paper/10',
  },
  leaf: {
    tile: 'bg-leaf-soft hover:bg-[#cfe9d8]',
    chip: 'bg-leaf text-white',
    arrow: 'bg-leaf text-white',
    ghost: 'text-leaf/15',
  },
  grape: {
    tile: 'bg-grape-soft hover:bg-[#e2d6f8]',
    chip: 'bg-grape text-white',
    arrow: 'bg-grape text-white',
    ghost: 'text-grape/15',
  },
};

const SPANS = [
  'md:col-span-2 lg:col-span-5',
  'md:col-span-1 lg:col-span-3',
  'md:col-span-1 lg:col-span-4',
  'md:col-span-1 lg:col-span-4',
  'md:col-span-1 lg:col-span-4',
  'md:col-span-2 lg:col-span-4',
];

export function JourneyBento() {
  return (
    <section className="section" aria-labelledby="journey-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Do something"
          title={
            <>
              What do you want to <span className="squiggle">get done?</span>
            </>
          }
          description="Pick the job in front of you and jump straight to the steps — no digging through menus."
          actionHref="/articles"
          actionLabel="All guides"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {JOURNEYS.map((journey, i) => {
            const tone = TONE[journey.tone] ?? TONE.red;
            const dark = journey.tone === 'ink';
            return (
              <Reveal key={journey.title} index={i} className={SPANS[i] ?? 'lg:col-span-4'}>
                <Link
                  href={journey.href}
                  className={cn(
                    'group relative flex h-full min-h-[210px] flex-col overflow-hidden rounded-[26px] border-[3px] border-ink p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-hard-lg sm:p-8',
                    tone.tile,
                  )}
                >
                  <Icon
                    name={journey.icon}
                    className={cn('pointer-events-none absolute -bottom-6 -right-4 h-40 w-40', tone.ghost)}
                    strokeWidth={1.4}
                  />
                  <div className="relative flex items-center justify-between">
                    <span
                      className={cn(
                        'grid h-14 w-14 place-items-center rounded-2xl border-[2.5px] border-ink shadow-hard-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105',
                        tone.chip,
                      )}
                    >
                      <Icon name={journey.icon} className="h-7 w-7" strokeWidth={2.2} />
                    </span>
                    <span
                      className={cn(
                        'grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-ink bg-card text-ink shadow-hard-sm transition-all duration-300 group-hover:rotate-45',
                      )}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  <h3
                    className={cn(
                      'relative mt-5 max-w-[16ch] font-serif text-[1.55rem] font-bold leading-[1.12] sm:text-[1.85rem]',
                      dark ? 'text-paper' : 'text-ink',
                    )}
                  >
                    {journey.title}
                  </h3>
                  <p
                    className={cn(
                      'relative mt-2 max-w-[42ch] text-[1.05rem] leading-relaxed',
                      dark ? 'text-paper/75' : 'text-ink-soft',
                    )}
                  >
                    {journey.description}
                  </p>
                  <span
                    className={cn(
                      'relative mt-auto inline-flex items-center gap-2 pt-5 font-bold',
                      dark ? 'text-sun' : 'text-blue-deep',
                    )}
                  >
                    Open the steps
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
