// =============================================================
// OMIX Help — content model
// All help-center content is authored as typed, code-reviewed
// data (content-as-code). Articles use a small block schema that
// the <ArticleRenderer /> turns into the hand-drawn design system.
// =============================================================

export type ProductSlug = 'aide' | 'bro' | 'omix-websites';

export type ProductAccent = 'red' | 'blue' | 'amber';

export interface ProductHighlight {
  title: string;
  body: string;
  /** Key into the product glyph / icon map. */
  icon: string;
}

export interface ProductFact {
  label: string;
  value: string;
}

export interface Product {
  slug: ProductSlug;
  name: string;
  /** Short label used in tight spaces. */
  shortName: string;
  tagline: string;
  /** One-sentence positioning statement. */
  positioning: string;
  description: string;
  audience: string;
  glyph: 'pos' | 'chat' | 'web';
  accent: ProductAccent;
  /** Primary application URL. */
  appUrl: string;
  /** Download / install page, if the product ships installers. */
  downloadsUrl?: string;
  /** Marketing / product site. */
  marketingUrl?: string;
  platforms: string[];
  highlights: ProductHighlight[];
  facts: ProductFact[];
  /** Slug of the pricing article, when one exists. */
  pricingArticleSlug?: string;
  /** Curated starter article slug. */
  startArticleSlug: string;
}

export interface Category {
  /** Globally unique, URL-safe slug. */
  slug: string;
  name: string;
  description: string;
  productSlug: ProductSlug;
  icon: string;
  /** Order within the product's topic list. */
  order: number;
  /**
   * The legacy /categories/<slug> value from the database, when it differs
   * from the unique slug (the three products each had "getting-started").
   */
  legacySlug?: string;
}

// ---------- Article block schema ----------

export type CalloutTone = 'tip' | 'info' | 'warning' | 'danger' | 'success';

export interface TextBlock {
  type: 'p';
  /** Inline markdown: **bold**, *italic*, `code`, [label](href). */
  text: string;
}

export interface HeadingBlock {
  type: 'h2' | 'h3';
  text: string;
}

export interface ListBlock {
  type: 'ul' | 'ol';
  items: string[];
}

export interface StepsBlock {
  type: 'steps';
  items: { title: string; body?: string }[];
}

export interface ChecklistBlock {
  type: 'checklist';
  items: string[];
}

export interface CalloutBlock {
  type: 'callout';
  tone: CalloutTone;
  title?: string;
  text: string;
}

export interface CodeBlockData {
  type: 'code';
  lang?: string;
  filename?: string;
  code: string;
}

export interface TableBlock {
  type: 'table';
  head: string[];
  rows: string[][];
  caption?: string;
}

export interface QuoteBlock {
  type: 'quote';
  text: string;
  cite?: string;
}

export interface HrBlock {
  type: 'hr';
}

export type Block =
  | TextBlock
  | HeadingBlock
  | ListBlock
  | StepsBlock
  | ChecklistBlock
  | CalloutBlock
  | CodeBlockData
  | TableBlock
  | QuoteBlock
  | HrBlock;

export interface Article {
  slug: string;
  title: string;
  /** Short summary used in cards, rows, search and meta description. */
  summary: string;
  productSlug: ProductSlug;
  categorySlug: string;
  /** Estimated reading time in minutes. */
  readingTime: number;
  /** ISO date the guide was last meaningfully reviewed. */
  updatedAt: string;
  /** ISO date first published. */
  publishedAt: string;
  /** Curated ordering weight within a category (lower first). */
  order: number;
  featured?: boolean;
  /** Search keywords beyond title/summary. */
  keywords?: string[];
  body: Block[];
}

export interface FaqItem {
  q: string;
  a: string;
  /** Optional product scope; omitted = general. */
  productSlug?: ProductSlug;
}

export interface Journey {
  title: string;
  description: string;
  href: string;
  icon: string;
  tone: 'red' | 'blue' | 'sun' | 'ink' | 'leaf' | 'grape';
  /** Bento span hint. */
  size: 'lg' | 'md' | 'sm';
  productSlug?: ProductSlug;
}

export interface SocialLink {
  name: string;
  href: string;
  iconPath: string;
}

export interface SearchResultArticle {
  kind: 'article';
  slug: string;
  title: string;
  summary: string;
  productSlug: ProductSlug;
  productName: string;
  categorySlug: string;
  categoryName: string;
  readingTime: number;
}

export interface SearchResultEntity {
  kind: 'product' | 'category';
  slug: string;
  title: string;
  subtitle: string;
  href: string;
}

export type SearchSuggestion =
  | (SearchResultArticle & { type: 'article' })
  | (SearchResultEntity & { type: 'product' | 'category' });
