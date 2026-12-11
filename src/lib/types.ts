export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  product: { name: string; slug: string } | null;
  category: { name: string; slug: string } | null;
  readingTime: number;
  viewCount: number;
  publishedAt: Date | null;
  updatedAt?: Date;
}

export interface ProductArticle {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  product: { name: string; slug: string };
  category: { name: string; slug: string } | null;
  readingTime: number;
  viewCount: number;
  publishedAt: Date | null;
  updatedAt?: Date;
}