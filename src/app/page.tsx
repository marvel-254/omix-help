import { Hero } from '@/components/home/hero';
import { ProductCards } from '@/components/home/product-cards';
import { CategoryCards } from '@/components/home/category-cards';
import { PopularArticles } from '@/components/home/popular-articles';
import { RecentlyUpdated } from '@/components/home/recently-updated';
import { ContactCTA } from '@/components/home/contact-cta';

export default async function HomePage() {
  return (
    <>
      <Hero />
      <ProductCards products={[]} />
      <CategoryCards categories={[]} />
      <PopularArticles articles={[]} />
      <RecentlyUpdated articles={[]} />
      <ContactCTA />
    </>
  );
}