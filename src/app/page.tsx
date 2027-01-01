import { HomeHero } from '@/components/home/home-hero';
import { TopicMarquee } from '@/components/home/topic-marquee';
import { JourneyBento } from '@/components/home/journey-bento';
import { ProductIndex } from '@/components/home/product-index';
import { FeaturedReads } from '@/components/home/featured-reads';
import { TopicDirectory, type DirectoryGroup } from '@/components/home/topic-directory';
import { PromiseBand } from '@/components/home/promise-band';
import { UpdatesTimeline } from '@/components/home/updates-timeline';
import { FaqContactSplit } from '@/components/home/faq-contact-split';
import { SectionHeading } from '@/components/content/section-heading';
import { Reveal } from '@/components/ui/reveal';
import { getProductWithCounts, getArticleItemsByCategory } from '@/content';

export default function HomePage() {
  const directoryGroups: DirectoryGroup[] = [];
  for (const slug of ['aide', 'bro', 'omix-websites'] as const) {
    const product = getProductWithCounts(slug);
    if (!product) continue;
    directoryGroups.push({
      productSlug: product.slug,
      productName: product.name,
      productIcon: product.glyph === 'pos' ? 'store' : product.glyph === 'chat' ? 'chat' : 'globe',
      accent: product.accent,
      categories: product.categories.map((c) => ({
        slug: c.slug,
        name: c.name,
        description: c.description,
        icon: c.icon,
        articleCount: c.articleCount,
        articles: getArticleItemsByCategory(c.slug)
          .slice(0, 3)
          .map((a) => ({ slug: a.slug, title: a.title })),
      })),
    });
  }

  return (
    <>
      <HomeHero />
      <TopicMarquee />
      <JourneyBento />
      <ProductIndex />
      <FeaturedReads />

      <section className="section" aria-labelledby="directory-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Browse by topic"
            eyebrowTone="blue"
            title={
              <>
                Every corner of each product, <span className="marker-blue marker">indexed.</span>
              </>
            }
            description="Switch product to explore its topics, then open a category for the full ordered set of guides."
            actionHref="/categories"
            actionLabel="All topics"
          />
          <Reveal className="mt-12">
            <TopicDirectory groups={directoryGroups} />
          </Reveal>
        </div>
      </section>

      <PromiseBand />
      <UpdatesTimeline />
      <FaqContactSplit />
    </>
  );
}
