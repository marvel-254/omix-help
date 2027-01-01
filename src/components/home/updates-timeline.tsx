import Link from 'next/link';
import { ArrowRight, ArrowUpRight, RefreshCw } from 'lucide-react';
import { getLatestArticles, PRODUCT_MAP } from '@/content';
import { Reveal } from '@/components/ui/reveal';

function dateParts(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return { day: '—', month: 'Updated' };
  return {
    day: d.toLocaleDateString('en-GB', { day: '2-digit' }),
    month: d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }),
  };
}

export function UpdatesTimeline() {
  const latest = getLatestArticles(6);

  return (
    <section className="section" aria-labelledby="updates-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="eyebrow">
                <RefreshCw className="h-3.5 w-3.5" /> Fresh from the notebook
              </span>
              <h2
                id="updates-heading"
                className="mt-4 text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[2.9rem]"
              >
                Recently reviewed &amp; updated.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Products change quickly. These guides were checked against the latest workflows,
                pricing and settings.
              </p>
              <Link href="/articles?sort=recent" className="btn-base btn-secondary-hand mt-7 text-lg">
                Open the guide library <ArrowRight className="h-5 w-5" />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="relative lg:col-span-8">
          <ol className="relative space-y-5 before:absolute before:bottom-4 before:left-[27px] before:top-4 before:w-[3px] before:rounded-full before:bg-[repeating-linear-gradient(to_bottom,var(--color-ink)_0_8px,transparent_8px_16px)] before:opacity-25 sm:before:left-[35px]">
            {latest.map((article, i) => {
              const date = dateParts(article.updatedAt);
              const product = PRODUCT_MAP[article.productSlug];
              return (
                <Reveal as="li" key={article.slug} index={Math.min(i, 5)}>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="group relative flex gap-4 sm:gap-6"
                  >
                    <div className="relative z-10 flex w-14 shrink-0 flex-col items-center sm:w-[72px]">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl border-[2.5px] border-ink bg-card text-center shadow-hard-sm transition-transform group-hover:-rotate-6 sm:h-[72px] sm:w-[72px] sm:flex-col">
                        <span className="font-serif text-xl font-bold leading-none sm:text-2xl">{date.day}</span>
                        <span className="text-[0.6rem] font-bold uppercase leading-tight tracking-wide text-ink-soft sm:text-[0.68rem]">
                          {date.month}
                        </span>
                      </span>
                    </div>
                    <div className="card card-interactive flex-1 p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <span className="tag tag-blue mb-2 !py-1 !text-[0.68rem]">{product?.name}</span>
                          <h3 className="font-serif text-[1.35rem] font-bold leading-snug transition-colors group-hover:text-accent sm:text-[1.6rem]">
                            {article.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-[1rem] leading-relaxed text-ink-soft">
                            {article.summary}
                          </p>
                        </div>
                        <span
                          aria-hidden
                          className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-card shadow-hard-sm transition-all group-hover:rotate-45 group-hover:bg-accent group-hover:text-white"
                        >
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
