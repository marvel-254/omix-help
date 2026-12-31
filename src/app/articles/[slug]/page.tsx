import { db } from '@/lib/db';
import { articles, products, categories, articleViews } from '@/db/schema';
import { eq, desc, and, sql, or } from 'drizzle-orm';
import { ArticleContent } from '@/components/articles/article-content';
import type { Node } from '@/components/articles/article-content';
import { ArticleFeedback } from '@/components/articles/ui/article-feedback';
import { ArticleMeta } from '@/components/articles/ui/article-meta';
import { ArticleNav } from '@/components/articles/ui/article-nav';
import { ContactCTA } from '@/components/home/contact-cta';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate } from '@/lib/utils';
import { cookies } from 'next/headers';
import { iconSize } from '@/lib/icons';
import { ChevronRight } from 'lucide-react';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;

  try {
    const articleData = await db
      .select({
        id: articles.id,
        title: articles.title,
        slug: articles.slug,
        summary: articles.summary,
        seoTitle: articles.seoTitle,
        seoDescription: articles.seoDescription,
        publishedAt: articles.publishedAt,
        updatedAt: articles.updatedAt,
        status: articles.status,
      })
      .from(articles)
      .where(eq(articles.slug, slug))
      .limit(1);

    if (articleData.length === 0 || articleData[0].status !== 'published') {
      return {
        title: 'Article Not Found',
        description: 'The article you are looking for does not exist or is not published.',
      };
    }

    const article = articleData[0];
    const title = article.seoTitle || article.title;
    const description = article.seoDescription || article.summary || '';

    return {
      title,
      description,
      openGraph: {
        type: 'article',
        title,
        description,
        url: `https://help.omixsystems.store/articles/${slug}`,
        publishedTime: article.publishedAt?.toISOString(),
        modifiedTime: article.updatedAt?.toISOString(),
      },
      article: {
        title,
        description,
        publishedTime: article.publishedAt?.toISOString(),
        modifiedTime: article.updatedAt?.toISOString(),
        tag: [slug],
      },
    };
  } catch {
    return {
      title: 'Article Not Found',
      description: 'The article you are looking for does not exist or is not published.',
    };
  }
}

interface RelatedArticle {
  id: string;
  title: string;
  slug: string;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;

  try {
    const articleData = await db
      .select({
        id: articles.id,
        title: articles.title,
        slug: articles.slug,
        summary: articles.summary,
        contentJson: articles.contentJson,
        status: articles.status,
        product: {
          id: products.id,
          name: products.name,
          slug: products.slug,
          description: products.description,
        },
        category: {
          name: categories.name,
          slug: categories.slug,
          description: categories.description,
        },
        readingTime: articles.readingTime,
        publishedAt: articles.publishedAt,
        updatedAt: articles.updatedAt,
        relatedArticles: sql`(
          SELECT json_agg(
            json_build_object(
              'id', a.id,
              'title', a.title,
              'slug', a.slug
            )
          )
          FROM articles a
          WHERE (a.category_id = ${articles.categoryId} OR a.product_id = ${articles.productId})
            AND a.id != ${articles.id}
            AND a.status = 'published'
          LIMIT 5
        )`,
      })
      .from(articles)
      .leftJoin(categories, eq(articles.categoryId, categories.id))
      .leftJoin(products, eq(articles.productId, products.id))
      .where(eq(articles.slug, slug))
      .limit(1);

    if (articleData.length === 0) {
      notFound();
    }

    const article = articleData[0];

    if (article.status !== 'published') {
      notFound();
    }

    const cookieStore = await cookies();
    const sessionId = cookieStore.get('omix-session')?.value;

    if (sessionId) {
      await db
        .insert(articleViews)
        .values({
          articleId: article.id,
          anonymousSessionId: sessionId,
        })
        .catch(() => {});
    }

    const viewCount = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(articleViews)
      .where(eq(articleViews.articleId, article.id));

    const relatedArticles = Array.isArray(article.relatedArticles)
      ? article.relatedArticles
      : [];

    const breadcrumbList = [
      { name: 'Home', href: '/' },
      { name: 'Articles', href: '/articles' },
      { name: article.product?.name || 'Product', href: article.product?.slug ? `/products/${article.product.slug}` : undefined },
      ...(article.category?.name ? [{ name: article.category.name, href: article.category.slug ? `/categories/${article.category.slug}` : undefined }] : []),
      { name: article.title },
    ];

    return (
      <article className="section-spacing">
        <div className="container-article">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-base text-foreground mb-10 reveal">
            {breadcrumbList.map((item, index) => (
              <span key={index} className="flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight className={iconSize.xs} aria-hidden="true" style={{ opacity: 0.5 }} />
                )}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-accent transition-colors text-foreground wobbly-md border-2 border-transparent hover:border-accent px-3 py-1"
                    aria-current={index === breadcrumbList.length - 1 ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span className="font-serif font-bold text-foreground">{item.name}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="article-layout">
            <aside className="article-sidebar sticky top-24 hidden lg:block">
              <div className="max-h-[calc(100vh-8rem)] overflow-y-auto pr-4">
                <div id="toc" />
              </div>
            </aside>

            <div className="min-w-0">
              <header className="mb-12">
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span className="badge-hand tag-blue text-xs">{article.product?.name || 'Product'}</span>
                  {article.category && <span className="badge-hand tag-green text-xs">{article.category.name}</span>}
                </div>

                <h1 className="text-[40px] sm:text-[48px] md:text-[56px] font-serif font-bold tracking-[-0.03em] leading-[1.1] mb-6 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                  {article.title}
                </h1>

                {article.summary && (
                  <p className="text-lg text-foreground leading-[1.6] mb-10 max-w-[55ch] text-pretty">
                    {article.summary}
                  </p>
                )}

                <ArticleMeta
                  readingTime={article.readingTime}
                  viewCount={Number(viewCount[0]?.count || 0)}
                  publishedAt={article.publishedAt}
                  updatedAt={article.updatedAt}
                  authorName={article.product?.name}
                />
              </header>

              <div className="max-w-[var(--max-width-article)] reveal">
                <ArticleContent content={article.contentJson as Node} />
              </div>

              {relatedArticles.length > 0 && (
                <section className="mt-20" aria-labelledby="related-heading">
                  <div className="eyebrow mb-3">More Reading</div>
                  <h2 id="related-heading" className="text-[28px] font-serif font-bold tracking-[-0.02em] mb-10 text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                    Related Articles
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relatedArticles.map((related: RelatedArticle, index) => (
                      <Link key={related.id} href={`/articles/${related.slug}`} className="group reveal" style={{ '--index': index } as React.CSSProperties}>
                        <Card className="h-full group-hover:border-accent hover:shadow-hard hover:rotate-1">
                          <div className="p-5 sm:p-6">
                            <h3 className="font-serif font-bold text-lg text-foreground group-hover:text-accent transition-colors">
                              {related.title}
                            </h3>
                          </div>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              <ArticleNav />

              <ArticleFeedback
                articleId={article.id}
                articleSlug={article.slug}
                initialCount={{ helpful: 0, notHelpful: 0 }}
              />

              <div className="mt-20 reveal">
                <ContactCTA />
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  } catch (error) {
    console.error('Failed to load article:', error);
    notFound();
  }
}
