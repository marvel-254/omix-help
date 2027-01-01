import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/ui/reveal';

export function SectionHeading({
  eyebrow,
  eyebrowTone = 'default',
  title,
  description,
  actionHref,
  actionLabel,
  align = 'left',
  className,
}: {
  eyebrow?: string;
  eyebrowTone?: 'default' | 'red' | 'blue' | 'sun';
  title: React.ReactNode;
  description?: React.ReactNode;
  actionHref?: string;
  actionLabel?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-5 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'md:flex-col md:items-center md:text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <span
            className={cn(
              'eyebrow mb-4',
              eyebrowTone === 'red' && 'eyebrow-red',
              eyebrowTone === 'blue' && 'eyebrow-blue',
              eyebrowTone === 'sun' && 'eyebrow-sun',
            )}
          >
            {eyebrow}
          </span>
        )}
        <h2 className="text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.9rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-lg leading-relaxed text-ink-soft sm:text-xl">{description}</p>
        )}
      </div>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border-[2.5px] border-ink bg-card px-5 py-2.5 text-lg font-bold shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-postit hover:shadow-hard md:self-auto"
        >
          {actionLabel}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  );
}
