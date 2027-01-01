import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, ExternalLink } from 'lucide-react';
import { PRODUCTS } from '@/content';
import { getProductWithCounts } from '@/content';
import { ProductGlyph, SparkDoodle } from '@/components/brand/art';
import { Icon } from '@/components/brand/icon';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { Reveal } from '@/components/ui/reveal';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Manual dossiers for the OMIX product family: Aide offline POS, Bro private messaging and OMIX Websites builder.',
  alternates: { canonical: '/products' },
  openGraph: {
    title: 'Products · OMIX Help',
    description: 'Pick a product and open its complete field manual.',
    url: '/products',
  },
};

const ACCENT_RIBBON: Record<string, string> = {
  red: 'bg-red-soft',
  blue: 'bg-blue-soft',
  amber: 'bg-amber-soft',
};

const ACCENT_TAG: Record<string, string> = {
  red: 'bg-accent text-white',
  blue: 'bg-blue text-white',
  amber: 'bg-amber text-white',
};

export default function ProductsPage() {
  const products = PRODUCTS.map((p) => getProductWithCounts(p.slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  return (
    <div>
      {/* Ink poster header */}
      <section className="ink-band relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-blue/25 blur-3xl"
        />
        <div className="container-x relative py-14 sm:py-20">
          <div className="mb-6 [&_a]:text-paper/80 [&_a:hover]:bg-paper/10 [&_a:hover]:text-paper [&_span]:text-paper">
            <Breadcrumbs items={[{ label: 'Products' }]} />
          </div>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="eyebrow eyebrow-sun">
                <Icon name="book" className="h-3.5 w-3.5" /> Product dossiers
              </span>
              <h1 className="mt-5 text-[2.7rem] font-bold leading-[1.02] tracking-[-0.03em] text-paper sm:text-[4.4rem]">
                Three products.{' '}
                <span className="text-sun">One field manual.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-lg leading-relaxed text-paper/80 sm:text-xl">
                Each dossier collects the real workflows for a product — what it does, where to
                start, and every topic the guides cover.
              </p>
              <SparkDoodle className="mt-5 h-10 w-28 text-sun" />
            </div>
          </div>
        </div>
      </section>

      {/* Dossier spreads */}
      <div className="section-spacing">
        <div className="container-x space-y-10 lg:space-y-14">
          {products.map((product, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={product.slug}>
                <article
                  id={product.slug}
                  className="overflow-hidden rounded-[30px] border-[3px] border-ink bg-card shadow-hard-lg"
                >
                  <div
                    className={`grid lg:grid-cols-12 ${flip ? 'lg:[direction:rtl]' : ''}`}
                  >
                    {/* Glyph panel */}
                    <div
                      className={`relative flex flex-col justify-between gap-8 border-b-[3px] border-ink p-7 sm:p-9 lg:col-span-5 lg:border-b-0 lg:[direction:ltr] ${
                        flip ? 'lg:border-l-[3px]' : 'lg:border-r-[3px]'
                      } ${ACCENT_RIBBON[product.accent]}`}
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute right-5 top-4 select-none font-serif text-[5.5rem] font-bold leading-none text-ink/10"
                      >
                        0{i + 1}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`rounded-full border-2 border-ink px-3.5 py-1 text-sm font-bold shadow-hard-sm ${
                            ACCENT_TAG[product.accent]
                          }`}
                        >
                          {product.tagline}
                        </span>
                      </div>
                      <div className="mx-auto grid w-full max-w-[320px] place-items-center rounded-[26px] border-[3px] border-ink bg-card p-4 shadow-hard">
                        <ProductGlyph
                          glyph={product.glyph}
                          accent={product.accent}
                          className="h-auto w-full"
                        />
                      </div>
                      <div
                        className={`grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border-2 border-ink/15 bg-card/70 p-4 ${
                          flip ? 'lg:[direction:ltr]' : ''
                        }`}
                      >
                        {product.facts.slice(0, 4).map((fact) => (
                          <div key={fact.label}>
                            <div className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink-soft">
                              {fact.label}
                            </div>
                            <div className="mt-0.5 text-[0.95rem] font-bold leading-snug">
                              {fact.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Content panel */}
                    <div className="flex flex-col p-7 sm:p-9 lg:col-span-7 lg:[direction:ltr]">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-serif text-[2.3rem] font-bold leading-none sm:text-[3rem]">
                          {product.name}
                        </h2>
                        <span className="tag tag-soft">
                          {product.articleCount} {product.articleCount === 1 ? 'guide' : 'guides'}
                        </span>
                        <span className="tag tag-soft">{product.categories.length} topics</span>
                      </div>
                      <p className="mt-4 text-[1.1rem] font-bold leading-relaxed text-ink sm:text-[1.2rem]">
                        {product.positioning}
                      </p>
                      <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-soft">
                        {product.description}
                      </p>

                      {/* Highlights */}
                      <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        {product.highlights.map((h) => (
                          <div
                            key={h.title}
                            className="rounded-2xl border-2 border-ink/15 bg-cream p-4"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 border-ink bg-card shadow-hard-sm">
                                <Icon name={h.icon} className="h-4.5 w-4.5 text-accent" />
                              </span>
                              <h3 className="font-serif text-[1.1rem] font-bold leading-tight">
                                {h.title}
                              </h3>
                            </div>
                            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                              {h.body}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Platforms & topics */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {product.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="rounded-full border-2 border-dashed border-ink/35 px-3 py-1 text-sm font-bold text-ink-soft"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 border-t-[3px] border-dashed border-ink/15 pt-6">
                        <div className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
                          Topics in this manual
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {product.categories.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/categories/${cat.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-card px-3.5 py-1.5 text-[0.95rem] font-bold shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-postit"
                            >
                              {cat.name}
                              <span className="text-ink-soft">· {cat.articleCount}</span>
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/products/${product.slug}`}
                          className="btn-base btn-accent-hand text-lg"
                        >
                          Open the {product.name} manual <ArrowRight className="h-5 w-5" />
                        </Link>
                        <a
                          href={product.appUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-base btn-primary-hand text-lg"
                        >
                          Launch app <ExternalLink className="h-5 w-5" />
                        </a>
                        {product.downloadsUrl && (
                          <a
                            href={product.downloadsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2 py-2 text-[1.02rem] font-bold text-blue-deep hover:underline"
                          >
                            <Download className="h-4.5 w-4.5" /> Downloads
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
