import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleBrowser, type BrowserArticle } from '@/components/content/article-browser';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { getAllArticleItems, PRODUCTS, CATEGORIES, PRODUCT_MAP, CATEGORY_MAP } from '@/content';
import { ArrowRight, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'All Guides',
  description:
    'Browse every OMIX Help guide for Aide POS, Bro messenger and OMIX Websites — step-by-step tutorials, setup, billing, troubleshooting and more.',
  alternates: { canonical: '/articles' },
  openGraph: {
    title: 'All Guides · OMIX Help',
    description: 'Every step-by-step guide for Aide, Bro and OMIX Websites.',
    url: '/articles',
  },
};

export default function ArticlesPage() {
  const articles: BrowserArticle[] = getAllArticleItems().map((a) => ({
    ...a,
    productName: PRODUCT_MAP[a.productSlug]?.name,
    categoryName: CATEGORY_MAP[a.categorySlug]?.name,
  }));

  const productOptions = PRODUCTS.map((p) => ({ slug: p.slug, name: p.name }));
  const categoryOptions = CATEGORIES.map((c) => ({
    slug: c.slug,
    name: c.name,
    productSlug: c.productSlug,
  }));

  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b-[3px] border-ink bg-cream">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-6 -top-10 select-none font-serif text-[11rem] font-bold leading-none text-ink/[0.05] sm:text-[16rem]"
        >
          Guides
        </span>
        <div className="container-x relative py-12 sm:py-16">
          <Breadcrumbs items={[{ label: 'Guides' }]} />
          <span className="eyebrow">
            <BookOpen className="h-3.5 w-3.5" /> The library
          </span>
          <h1 className="mt-4 max-w-3xl text-[2.6rem] font-bold leading-[1.04] tracking-[-0.03em] sm:text-[4rem]">
            Every guide, <span className="marker">in one place.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            {articles.length} practical guides across {PRODUCTS.length} products and{' '}
            {CATEGORIES.length} topics. Filter by product, topic or keyword — or sort by the
            quickest read.
          </p>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container-x">
          <ArticleBrowser
            articles={articles}
            products={productOptions}
            categories={categoryOptions}
          />

          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[26px] border-[3px] border-ink bg-blue-soft p-7 shadow-hard sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="font-serif text-2xl font-bold sm:text-3xl">Can’t find the answer?</h2>
              <p className="mt-1 text-lg text-ink-soft">
                Search the whole manual or send us the exact screen you are stuck on.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/search" className="btn-base btn-primary-hand">
                Search <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/contact" className="btn-base btn-ink-hand">
                Contact support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
