import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FolderOpen } from 'lucide-react';
import { getProductWithCounts } from '@/content';
import { ProductGlyph } from '@/components/brand/art';
import { Icon } from '@/components/brand/icon';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { Reveal } from '@/components/ui/reveal';

export const metadata: Metadata = {
  title: 'Browse Topics',
  description:
    'Explore every help topic across Aide POS, Bro messenger and OMIX Websites — from first setup to billing, calls, inventory and deployment.',
  alternates: { canonical: '/categories' },
  openGraph: {
    title: 'Browse Topics · OMIX Help',
    description: 'All help topics, organised by product.',
    url: '/categories',
  },
};

export default function CategoriesPage() {
  const products = ['aide', 'bro', 'omix-websites']
    .map((s) => getProductWithCounts(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      <section className="relative overflow-hidden border-b-[3px] border-ink bg-cream">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-12 select-none font-serif text-[11rem] font-bold leading-none text-ink/[0.05] sm:text-[17rem]"
        >
          Topics
        </span>
        <div className="container-x relative py-12 sm:py-16">
          <Breadcrumbs items={[{ label: 'Topics' }]} />
          <span className="eyebrow">
            <FolderOpen className="h-3.5 w-3.5" /> The index
          </span>
          <h1 className="mt-4 max-w-3xl text-[2.6rem] font-bold leading-[1.04] tracking-[-0.03em] sm:text-[4rem]">
            Browse by <span className="marker-blue marker">topic.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            {products.reduce((n, p) => n + p.categories.length, 0)} topic areas across the three
            products. Open a topic for an ordered set of guides, or jump into a product manual.
          </p>
        </div>
      </section>

      <div className="section-spacing">
        <div className="container-x space-y-12">
          {products.map((product, pi) => (
            <Reveal key={product.slug}>
              <section
                aria-labelledby={`product-${product.slug}`}
                className="overflow-hidden rounded-[28px] border-[3px] border-ink bg-card shadow-hard"
              >
                {/* Product header */}
                <div className="flex flex-col gap-5 border-b-[3px] border-ink bg-cream p-6 sm:flex-row sm:items-center sm:p-8">
                  <div className="grid h-24 w-32 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink bg-card p-1 shadow-hard-sm">
                    <ProductGlyph glyph={product.glyph} accent={product.accent} className="h-20 w-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 id={`product-${product.slug}`} className="font-serif text-3xl font-bold sm:text-4xl">
                      {product.name}
                    </h2>
                    <p className="mt-1 max-w-2xl text-lg text-ink-soft">{product.description}</p>
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="btn-base btn-ink-hand shrink-0 self-start sm:self-center"
                  >
                    Product hub <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>

                {/* Category index rows */}
                <ul className="divide-y-2 divide-dashed divide-ink/12">
                  {product.categories.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/categories/${cat.slug}`}
                        className="group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-cream sm:gap-6 sm:px-8"
                      >
                        <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink bg-card p-3 shadow-hard-sm transition-transform group-hover:-rotate-6" style={{ width: '3.25rem', height: '3.25rem' }}>
                          <Icon name={cat.icon} className="h-6 w-6" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="font-serif text-[1.35rem] font-bold leading-tight transition-colors group-hover:text-accent sm:text-[1.6rem]">
                              {cat.name}
                            </span>
                            <span className="tag tag-soft !py-0.5 !text-[0.7rem]">
                              {cat.articleCount} {cat.articleCount === 1 ? 'guide' : 'guides'}
                            </span>
                          </span>
                          <span className="mt-0.5 block max-w-2xl text-[1rem] leading-relaxed text-ink-soft">
                            {cat.description}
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
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
