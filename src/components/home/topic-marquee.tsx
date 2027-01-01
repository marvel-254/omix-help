import { PRODUCTS } from '@/content/products';
import { CATEGORIES } from '@/content/categories';

export function TopicMarquee() {
  const terms = [
    ...PRODUCTS.map((p) => p.name),
    ...CATEGORIES.map((c) => c.name),
    'M-Pesa',
    'Offline mode',
    'Custom domains',
    'Voice notes',
  ];
  const loop = [...terms, ...terms];

  return (
    <section aria-hidden="true" className="marquee-paused overflow-hidden py-5">
      <div className="w-[104%] -translate-x-[2%] -rotate-1 border-y-[3px] border-ink bg-postit py-3 shadow-hard-sm">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {loop.map((term, i) => (
            <span key={`${term}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-serif text-2xl font-bold uppercase tracking-wide text-ink sm:text-3xl">
                {term}
              </span>
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-accent" aria-hidden>
                <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
