import Link from 'next/link';
import { Clock, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  getFeaturedArticles,
  getRecommendedArticles,
  getHomeStats,
  PRODUCT_MAP,
  CATEGORY_MAP,
} from '@/content';
import { ProductGlyph } from '@/components/brand/art';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/content/section-heading';

const FEATURE_BG: Record<string, string> = {
  aide: 'bg-red-soft',
  bro: 'bg-blue-soft',
  'omix-websites': 'bg-amber-soft',
};

export function FeaturedReads() {
  const stats = getHomeStats();
  const featured = getFeaturedArticles(1)[0];
  const recommended = getRecommendedArticles(6).filter((a) => a.slug !== featured?.slug).slice(0, 5);

  if (!featured) return null;
  const product = PRODUCT_MAP[featured.productSlug];
  const category = CATEGORY_MAP[featured.categorySlug];

  return (
    <section className="section relative" aria-labelledby="featured-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Start here"
          eyebrowTone="red"
          title={
            <>
              Guides worth opening <span className="marker">first.</span>
            </>
          }
          description="The highest-leverage pages for getting set up and unblocking the common jobs."
          actionHref="/articles"
          actionLabel="Every guide"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Feature */}
          <Reveal className="lg:col-span-5">
            <Link
              href={`/articles/${featured.slug}`}
              className={`card card-interactive group flex h-full flex-col overflow-hidden p-7 sm:p-9 ${FEATURE_BG[featured.productSlug] ?? 'bg-cream'}`}
            >
              <div className="flex items-center justify-between">
                <span className="sticker rotate-[-3deg] bg-accent text-white">
                  <Sparkles className="h-4 w-4" /> Editor’s pick
                </span>
                <span className="tag tag-ink">{product?.name}</span>
              </div>

              <div className="my-6 flex justify-center">
                <ProductGlyph
                  glyph={product?.glyph ?? 'pos'}
                  accent={product?.accent}
                  className="h-40 w-full max-w-[300px] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.03]"
                />
              </div>

              {category && (
                <span className="tag tag-soft mb-3 self-start">{category.name}</span>
              )}
              <h3 className="font-serif text-[1.9rem] font-bold leading-[1.1] tracking-tight sm:text-[2.2rem]">
                {featured.title}
              </h3>
              <p className="mt-3 text-[1.08rem] leading-relaxed text-ink-soft">{featured.summary}</p>

              <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-ink-soft">
                  <Clock className="h-4 w-4" /> {featured.readingTime} min read
                </span>
                <span className="btn-base btn-ink-hand !min-h-[46px] text-base">
                  Read guide <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Ranked list */}
          <Reveal index={1} className="lg:col-span-7">
            <ol className="flex h-full flex-col justify-between rounded-[26px] border-[3px] border-ink bg-card p-3 shadow-hard sm:p-5">
              {recommended.map((article, i) => {
                const p = PRODUCT_MAP[article.productSlug];
                return (
                  <li key={article.slug}>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="group flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors hover:bg-cream sm:gap-6 sm:px-5"
                    >
                      <span
                        aria-hidden
                        className="w-10 shrink-0 font-serif text-[2rem] font-bold leading-none text-ink/20 transition-colors group-hover:text-accent sm:w-14 sm:text-[2.6rem]"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="mb-1 flex flex-wrap items-center gap-2">
                          <span className="text-[0.72rem] font-bold uppercase tracking-wider text-blue-deep">
                            {p?.name}
                          </span>
                          <span aria-hidden className="text-ink-faint">•</span>
                          <span className="text-[0.72rem] font-bold uppercase tracking-wider text-ink-soft">
                            {article.readingTime} min
                          </span>
                        </span>
                        <span className="block font-serif text-[1.25rem] font-bold leading-snug transition-colors group-hover:text-accent sm:text-[1.45rem]">
                          {article.title}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-card shadow-hard-sm transition-all group-hover:rotate-45 group-hover:bg-accent group-hover:text-white"
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </Link>
                  </li>
                );
              })}
              <li className="px-3 pb-2 pt-3 sm:px-5">
                <Link
                  href="/articles"
                  className="flex items-center justify-center gap-2 rounded-2xl border-[2.5px] border-dashed border-ink/40 py-3.5 text-lg font-bold text-ink-soft transition-all hover:border-accent hover:text-accent"
                >
                  View all {stats.articles} guides <ArrowRight className="h-5 w-5" />
                </Link>
              </li>
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
