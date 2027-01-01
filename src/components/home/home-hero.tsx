import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { HeroSearch } from '@/components/search/search';
import { ProductGlyph, SparkDoodle, CurvedArrow } from '@/components/brand/art';
import { Reveal } from '@/components/ui/reveal';
import { POPULAR_SEARCHES, PRODUCTS, getHomeStats, getArticleItemsByProduct } from '@/content';

function HeroArt() {
  const counts: Record<string, number> = Object.fromEntries(
    PRODUCTS.map((p) => [p.slug, getArticleItemsByProduct(p.slug).length]),
  );
  return (
    <div className="relative mx-auto mt-4 w-full max-w-[560px] lg:mt-0 lg:max-w-none">
      {/* Mobile / tablet compact grid */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:hidden">
        {PRODUCTS.map((p, i) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className={`card card-interactive flex flex-col items-center gap-2 p-3 text-center sm:p-5 ${
              i === 1 ? 'sm:translate-y-3' : ''
            }`}
          >
            <ProductGlyph glyph={p.glyph} accent={p.accent} className="h-20 w-full sm:h-28" />
            <span className="font-serif text-base font-bold leading-tight sm:text-xl">{p.name}</span>
            <span className="tag tag-soft !text-[0.65rem]">{counts[p.slug]} guides</span>
          </Link>
        ))}
      </div>

      {/* Desktop layered notebook composition */}
      <div className="relative hidden h-[520px] lg:block" aria-hidden="false">
        <CurvedArrow className="absolute -left-2 top-6 z-20 h-24 w-28 rotate-[-8deg]" />
        <SparkDoodle className="absolute right-6 top-2 z-20 h-12 w-12 animate-wiggle" />
        <SparkDoodle className="absolute bottom-10 left-2 z-20 h-8 w-8" />

        {/* Aide card */}
        <Link
          href="/products/aide"
          className="card card-interactive absolute left-0 top-8 z-10 w-[248px] -rotate-[4deg] p-4"
        >
          <div className="tape left-1/2 top-[-12px] -translate-x-1/2" />
          <ProductGlyph glyph="pos" accent="red" className="h-32 w-full" />
          <p className="mt-1 font-serif text-2xl font-bold">Aide</p>
          <p className="text-[0.95rem] leading-snug text-ink-soft">Offline POS & stock</p>
          <span className="tag tag-red mt-2">{counts.aide} guides</span>
        </Link>

        {/* Bro card */}
        <Link
          href="/products/bro"
          className="card card-interactive absolute right-0 top-0 z-10 w-[248px] rotate-[3deg] p-4"
        >
          <div className="tape left-1/2 top-[-12px] -translate-x-1/2" style={{ background: 'rgba(45,93,161,0.35)' }} />
          <ProductGlyph glyph="chat" accent="blue" className="h-32 w-full" />
          <p className="mt-1 font-serif text-2xl font-bold">Bro</p>
          <p className="text-[0.95rem] leading-snug text-ink-soft">Private messaging & calls</p>
          <span className="tag tag-blue mt-2">{counts.bro} guides</span>
        </Link>

        {/* Websites card */}
        <Link
          href="/products/omix-websites"
          className="card card-interactive absolute bottom-0 left-1/2 z-10 w-[270px] -translate-x-1/2 rotate-[-1.5deg] p-4"
        >
          <div className="tape left-1/2 top-[-12px] -translate-x-1/2" style={{ background: 'rgba(224,154,28,0.4)' }} />
          <ProductGlyph glyph="web" accent="amber" className="h-32 w-full" />
          <p className="mt-1 font-serif text-2xl font-bold">OMIX Websites</p>
          <p className="text-[0.95rem] leading-snug text-ink-soft">Build, domain & publish</p>
          <span className="tag tag-yellow mt-2">{counts['omix-websites']} guides</span>
        </Link>

        {/* Floating sticky notes */}
        <div className="animate-floaty absolute -left-4 bottom-24 z-20 rounded-xl border-2 border-ink bg-postit px-3.5 py-2 font-serif text-[0.95rem] font-bold shadow-hard-sm" style={{ '--float-rot': '-6deg' } as CSSProperties}>
          Works offline 📶
        </div>
        <div className="animate-floaty absolute -right-2 bottom-28 z-20 rounded-xl border-2 border-ink bg-leaf-soft px-3.5 py-2 font-serif text-[0.95rem] font-bold shadow-hard-sm" style={{ '--float-rot': '5deg', animationDelay: '1.2s' } as CSSProperties}>
          E2E encrypted 🔒
        </div>
      </div>
    </div>
  );
}

export function HomeHero() {
  const stats = getHomeStats();
  const facts = [
    { value: String(stats.articles), label: 'step-by-step guides' },
    { value: String(stats.categories), label: 'topic areas' },
    { value: String(stats.products), label: 'products covered' },
    { value: '<24h', label: 'support reply' },
  ];

  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      {/* ambient wash + margin line */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,210,63,0.22),transparent)]" />
        <div className="absolute inset-y-0 left-[7%] hidden w-px bg-red/20 lg:block" />
      </div>

      <div className="container-x grid items-center gap-10 pb-14 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-20">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="eyebrow eyebrow-red">
              <Star className="h-3.5 w-3.5 fill-current" /> OMIX Help Center · Field Notes
            </span>
          </Reveal>
          <Reveal index={1}>
            <h1
              id="hero-heading"
              className="mt-4 text-[2.7rem] font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-[4rem] lg:text-[4.6rem]"
            >
              The exact steps to{' '}
              <span className="relative whitespace-nowrap">
                <span className="marker">run your shop,</span>
              </span>{' '}
              chats &amp; website.
            </h1>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              Plain-language guides for <strong className="text-ink">Aide POS</strong>,{' '}
              <strong className="text-ink">Bro messenger</strong> and{' '}
              <strong className="text-ink">OMIX Websites</strong> — written from the real
              workflows, not generic documentation.
            </p>
          </Reveal>

          <Reveal index={3} className="mt-8">
            <HeroSearch popular={[...POPULAR_SEARCHES]} />
          </Reveal>

          <Reveal index={4}>
            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="border-l-[3px] border-ink/15 pl-3">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-serif text-3xl font-bold leading-none text-ink">{f.value}</dd>
                  <dd className="mt-1 text-[0.82rem] uppercase tracking-wide text-ink-soft">{f.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal index={5} className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/articles" className="btn-base btn-ink-hand text-lg">
              Browse all guides <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/products" className="btn-base btn-primary-hand text-lg">
              Explore products
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal index={2}>
            <HeroArt />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
