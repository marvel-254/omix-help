import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, CalendarDays, ArrowLeft, ArrowRight, ArrowUpRight, LifeBuoy } from 'lucide-react';
import {
  ARTICLES,
  getArticleBySlug,
  getAdjacentArticles,
  getRelatedArticles,
  SITE,
} from '@/content';
import { headingId } from '@/components/content/inline';
import { ArticleRenderer } from '@/components/content/article-renderer';
import { TocRail, TocDisclosure, type TocItem } from '@/components/content/toc';
import { ArticleFeedback } from '@/components/content/feedback';
import { ReadingProgress } from '@/components/content/reading-progress';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: 'Guide not found', robots: { index: false, follow: false } };
  }
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.summary,
      url: `/articles/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category.name,
      tags: article.keywords,
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.summary },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const toc: TocItem[] = article.body
    .filter((b): b is Extract<(typeof article.body)[number], { type: 'h2' | 'h3' }> =>
      b.type === 'h2' || b.type === 'h3',
    )
    .map((b) => ({ id: headingId(b.text), text: b.text, level: b.type === 'h2' ? 2 : 3 }));

  const adjacent = getAdjacentArticles(slug);
  const related = getRelatedArticles(slug, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: 'en',
    articleSection: article.category.name,
    keywords: (article.keywords ?? []).join(', '),
    author: { '@type': 'Organization', name: SITE.legalName },
    publisher: {
      '@type': 'Organization',
      name: SITE.legalName,
      logo: { '@type': 'ImageObject', url: `${SITE.url}/omix-logo.jpeg` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE.url}/articles/${article.slug}` },
  };

  const hasToc = toc.length >= 2;

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pb-6 pt-8 sm:pt-12">
        <div className="container-x">
          <Breadcrumbs
            items={[
              { label: 'Guides', href: '/articles' },
              { label: article.product.name, href: `/products/${article.product.slug}` },
              { label: article.category.name, href: `/categories/${article.category.slug}` },
              { label: article.title },
            ]}
          />

          <div
            className={
              hasToc
                ? 'mx-auto grid max-w-6xl grid-cols-1 gap-10 xl:grid-cols-[230px_minmax(0,720px)] xl:justify-center'
                : 'mx-auto max-w-[740px]'
            }
          >
            {hasToc && <TocRail items={toc} />}

            <div className="min-w-0">
              <TocDisclosure items={toc} />

              <header className="mb-9">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <Link href={`/products/${article.product.slug}`} className="tag tag-blue hover:!bg-blue-deep">
                    {article.product.name}
                  </Link>
                  <Link href={`/categories/${article.category.slug}`} className="tag tag-green">
                    {article.category.name}
                  </Link>
                  {article.featured && <span className="tag tag-red">Featured</span>}
                </div>

                <h1 className="text-[2.35rem] font-bold leading-[1.06] tracking-[-0.025em] text-ink sm:text-[3.4rem]">
                  {article.title}
                </h1>
                <p className="mt-5 max-w-[60ch] text-xl leading-relaxed text-ink-soft">
                  {article.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-y-[3px] border-dashed border-ink/20 py-4 text-[0.98rem] text-ink-soft">
                  <span className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-ink font-serif text-base font-bold text-paper">
                      O
                    </span>
                    <span className="leading-tight">
                      <span className="block font-serif font-bold text-ink">OMIX Team</span>
                      <span className="block text-xs uppercase tracking-wide">Support &amp; docs</span>
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <Clock className="h-4 w-4" /> {article.readingTime} min read
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4" /> Updated {formatDate(article.updatedAt)}
                  </span>
                </div>
              </header>

              <ArticleRenderer blocks={article.body} />

              <ArticleFeedback slug={article.slug} title={article.title} />

              {/* Prev / next */}
              {(adjacent.previous || adjacent.next) && (
                <nav aria-label="Guide navigation" className="mt-12 grid gap-4 sm:grid-cols-2">
                  {adjacent.previous ? (
                    <Link
                      href={`/articles/${adjacent.previous.slug}`}
                      className="card card-interactive group flex items-center gap-3 p-5"
                    >
                      <ArrowLeft className="h-6 w-6 shrink-0 text-accent transition-transform group-hover:-translate-x-1" />
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">
                          Previous guide
                        </span>
                        <span className="block truncate font-serif text-lg font-bold">
                          {adjacent.previous.title}
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <span className="hidden sm:block" />
                  )}
                  {adjacent.next && (
                    <Link
                      href={`/articles/${adjacent.next.slug}`}
                      className="card card-interactive group flex items-center justify-end gap-3 p-5 text-right"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">
                          Next guide
                        </span>
                        <span className="block truncate font-serif text-lg font-bold">
                          {adjacent.next.title}
                        </span>
                      </span>
                      <ArrowRight className="h-6 w-6 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </nav>
              )}

              {/* Related */}
              {related.length > 0 && (
                <section className="mt-14" aria-labelledby="related-heading">
                  <h2 id="related-heading" className="mb-6 font-serif text-3xl font-bold">
                    Keep reading
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {related.map((r) => {
                      return (
                        <Link
                          key={r.slug}
                          href={`/articles/${r.slug}`}
                          className="card card-interactive group flex items-start gap-3 p-5"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="mb-1 block text-[0.72rem] font-bold uppercase tracking-wider text-blue-deep">
                              {r.readingTime} min · guide
                            </span>
                            <span className="block font-serif text-[1.2rem] font-bold leading-snug transition-colors group-hover:text-accent">
                              {r.title}
                            </span>
                          </span>
                          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 transition-transform group-hover:rotate-45" />
                        </Link>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Compact support */}
              <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[24px] border-[3px] border-dashed border-ink/40 bg-cream p-6 sm:flex-row sm:items-center sm:p-7">
                <div className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-card shadow-hard-sm">
                    <LifeBuoy className="h-6 w-6 text-accent" />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-bold">This didn’t solve it?</p>
                    <p className="text-ink-soft">Send us the issue — a human will pick it up.</p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-3">
                  <Link href="/contact" className="btn-base btn-ink-hand">
                    Contact
                  </Link>
                  <a
                    href={`https://wa.me/${SITE.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-primary-hand"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
