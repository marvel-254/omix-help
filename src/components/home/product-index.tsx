import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MessagesSquare } from 'lucide-react';
import { getProductWithCounts } from '@/content';
import { ProductGlyph } from '@/components/brand/art';
import { Reveal } from '@/components/ui/reveal';

export function ProductIndex() {
  const products = ['aide', 'bro', 'omix-websites']
    .map((slug) => getProductWithCounts(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="section relative" aria-labelledby="product-index-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="eyebrow eyebrow-blue">The toolkit</span>
              <h2
                id="product-index-heading"
                className="mt-4 text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[2.9rem]"
              >
                Three products, <span className="marker-blue marker">one manual.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Each product has its own corner of the notebook — quickstarts, how-tos and
                troubleshooting written around the screens you actually use.
              </p>
              <Link href="/products" className="btn-base btn-primary-hand mt-7 text-lg">
                See the full library <ArrowRight className="h-5 w-5" />
              </Link>

              <div className="mt-8 flex items-start gap-4 rounded-2xl border-[2.5px] border-ink bg-blue-soft p-5 shadow-card">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-card shadow-hard-sm">
                  <MessagesSquare className="h-6 w-6 text-blue" />
                </span>
                <div>
                  <p className="font-serif text-xl font-bold">Not sure where to look?</p>
                  <p className="mt-1 text-ink-soft">
                    Tell us what you are trying to do and we will point you to the right page.
                  </p>
                  <Link href="/contact" className="link-hand mt-2 text-blue-deep">
                    Ask support <ArrowRight className="inline h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-8">
          {products.map((product, i) => (
            <Reveal key={product.slug} index={i}>
              <Link
                href={`/products/${product.slug}`}
                className="card card-interactive group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 p-5 sm:grid-cols-[auto_1fr_auto] sm:gap-x-7 sm:p-7"
              >
                <div className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-2 -top-3 z-10 font-serif text-sm font-bold text-ink-faint"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="grid h-20 w-24 place-items-center rounded-2xl border-[2.5px] border-ink bg-cream p-1 shadow-hard-sm sm:h-28 sm:w-32">
                    <ProductGlyph glyph={product.glyph} accent={product.accent} className="h-16 w-full sm:h-20" />
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-[1.8rem] font-bold leading-none sm:text-[2.2rem]">
                      {product.name}
                    </h3>
                    <span className="tag tag-soft !text-[0.7rem]">{product.articleCount} guides</span>
                  </div>
                  <p className="mt-1.5 text-lg font-bold text-ink">{product.tagline}</p>
                  <p className="mt-1 line-clamp-2 text-[1.02rem] leading-relaxed text-ink-soft">
                    {product.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.categories.slice(0, 4).map((c) => (
                      <span key={c.slug} className="tag tag-soft !py-1 !text-[0.72rem]">
                        {c.name}
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  aria-hidden
                  className="col-start-2 row-start-1 hidden h-14 w-14 place-items-center justify-self-end rounded-full border-[3px] border-ink bg-card shadow-hard transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-white sm:col-start-3 sm:row-start-1 sm:flex"
                >
                  <ArrowUpRight className="h-6 w-6" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
