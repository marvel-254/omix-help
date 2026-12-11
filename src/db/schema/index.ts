import { pgTable, uuid, varchar, text, boolean, integer, timestamp, pgEnum, uniqueIndex, index, jsonb } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const productStatusEnum = pgEnum('product_status', ['published', 'hidden']);
export const articleStatusEnum = pgEnum('article_status', ['draft', 'published', 'archived']);
export const supportStatusEnum = pgEnum('support_status', ['open', 'in_progress', 'awaiting_customer', 'resolved', 'closed']);
export const supportCategoryEnum = pgEnum('support_category', ['technical', 'account', 'billing', 'feature', 'bug', 'other']);
export const adminRoleEnum = pgEnum('admin_role', ['admin', 'editor', 'viewer']);

export const products = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  description: text('description'),
  iconUrl: varchar('icon_url', { length: 500 }),
  status: productStatusEnum('status').notNull().default('hidden'),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('products_status_idx').on(table.status),
  index('products_display_order_idx').on(table.displayOrder),
]);

export const categories = pgTable('categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  slug: varchar('slug', { length: 100 }).notNull(),
  description: text('description'),
  productId: uuid('product_id').references(() => products.id, { onDelete: 'set null' }),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  uniqueIndex('categories_slug_product_idx').on(table.slug, table.productId),
  index('categories_product_idx').on(table.productId),
  index('categories_display_order_idx').on(table.displayOrder),
]);

export const articles = pgTable('articles', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  summary: text('summary'),
  contentJson: jsonb('content_json').notNull().default({}),
  productId: uuid('product_id').notNull().references(() => products.id, { onDelete: 'cascade' }),
  categoryId: uuid('category_id').references(() => categories.id, { onDelete: 'set null' }),
  authorId: uuid('author_id').notNull(),
  status: articleStatusEnum('status').notNull().default('draft'),
  isFeatured: boolean('is_featured').notNull().default(false),
  readingTime: integer('reading_time').notNull().default(0),
  seoTitle: varchar('seo_title', { length: 255 }),
  seoDescription: varchar('seo_description', { length: 500 }),
  publishedAt: timestamp('published_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('articles_product_idx').on(table.productId),
  index('articles_category_idx').on(table.categoryId),
  index('articles_status_idx').on(table.status),
  index('articles_published_idx').on(table.publishedAt),
  index('articles_featured_idx').on(table.isFeatured),
]);

export const articleKeywords = pgTable('article_keywords', {
  id: uuid('id').primaryKey().defaultRandom(),
  articleId: uuid('article_id').notNull().references(() => articles.id, { onDelete: 'cascade' }),
  keyword: varchar('keyword', { length: 100 }).notNull(),
}, (table) => [
  uniqueIndex('article_keywords_article_keyword_idx').on(table.articleId, table.keyword),
  index('article_keywords_keyword_idx').on(table.keyword),
]);

export const articleViews = pgTable('article_views', {
  id: uuid('id').primaryKey().defaultRandom(),
  articleId: uuid('article_id').notNull().references(() => articles.id, { onDelete: 'cascade' }),
  anonymousSessionId: varchar('anonymous_session_id', { length: 100 }).notNull(),
  viewedAt: timestamp('viewed_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('article_views_article_idx').on(table.articleId),
  index('article_views_session_idx').on(table.anonymousSessionId),
]);

export const articleFeedback = pgTable('article_feedback', {
  id: uuid('id').primaryKey().defaultRandom(),
  articleId: uuid('article_id').notNull().references(() => articles.id, { onDelete: 'cascade' }),
  helpful: boolean('helpful').notNull(),
  comment: text('comment'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('article_feedback_article_idx').on(table.articleId),
]);

export const supportRequests = pgTable('support_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  referenceNumber: varchar('reference_number', { length: 20 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  productId: uuid('product_id').references(() => products.id, { onDelete: 'set null' }),
  category: supportCategoryEnum('category').notNull(),
  subject: varchar('subject', { length: 255 }).notNull(),
  description: text('description').notNull(),
  attachmentUrl: varchar('attachment_url', { length: 500 }),
  status: supportStatusEnum('status').notNull().default('open'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('support_requests_status_idx').on(table.status),
  index('support_requests_product_idx').on(table.productId),
  index('support_requests_email_idx').on(table.email),
]);

export const supportNotes = pgTable('support_notes', {
  id: uuid('id').primaryKey().defaultRandom(),
  supportRequestId: uuid('support_request_id').notNull().references(() => supportRequests.id, { onDelete: 'cascade' }),
  adminUserId: uuid('admin_user_id').notNull(),
  note: text('note').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('support_notes_request_idx').on(table.supportRequestId),
]);

export const supportStatusHistory = pgTable('support_status_history', {
  id: uuid('id').primaryKey().defaultRandom(),
  supportRequestId: uuid('support_request_id').notNull().references(() => supportRequests.id, { onDelete: 'cascade' }),
  previousStatus: supportStatusEnum('previous_status').notNull(),
  newStatus: supportStatusEnum('new_status').notNull(),
  changedBy: uuid('changed_by').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('support_status_history_request_idx').on(table.supportRequestId),
]);

export const searchLogs = pgTable('search_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  query: varchar('query', { length: 500 }).notNull(),
  resultsCount: integer('results_count').notNull().default(0),
  selectedArticleId: uuid('selected_article_id').references(() => articles.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('search_logs_query_idx').on(table.query),
  index('search_logs_created_idx').on(table.createdAt),
]);

export const adminUsers = pgTable('admin_users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  role: adminRoleEnum('role').notNull().default('editor'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  index('admin_users_email_idx').on(table.email),
]);

export const productsRelations = relations(products, ({ many }) => ({
  categories: many(categories),
  articles: many(articles),
  supportRequests: many(supportRequests),
}));

export const categoriesRelations = relations(categories, ({ one, many }) => ({
  product: one(products, { fields: [categories.productId], references: [products.id] }),
  articles: many(articles),
}));

export const articlesRelations = relations(articles, ({ one, many }) => ({
  product: one(products, { fields: [articles.productId], references: [products.id] }),
  category: one(categories, { fields: [articles.categoryId], references: [categories.id] }),
  keywords: many(articleKeywords),
  views: many(articleViews),
  feedback: many(articleFeedback),
  searchLogs: many(searchLogs),
}));

export const articleKeywordsRelations = relations(articleKeywords, ({ one }) => ({
  article: one(articles, { fields: [articleKeywords.articleId], references: [articles.id] }),
}));

export const articleViewsRelations = relations(articleViews, ({ one }) => ({
  article: one(articles, { fields: [articleViews.articleId], references: [articles.id] }),
}));

export const articleFeedbackRelations = relations(articleFeedback, ({ one }) => ({
  article: one(articles, { fields: [articleFeedback.articleId], references: [articles.id] }),
}));

export const supportRequestsRelations = relations(supportRequests, ({ one, many }) => ({
  product: one(products, { fields: [supportRequests.productId], references: [products.id] }),
  notes: many(supportNotes),
  statusHistory: many(supportStatusHistory),
}));

export const supportNotesRelations = relations(supportNotes, ({ one }) => ({
  supportRequest: one(supportRequests, { fields: [supportNotes.supportRequestId], references: [supportRequests.id] }),
}));

export const supportStatusHistoryRelations = relations(supportStatusHistory, ({ one }) => ({
  supportRequest: one(supportRequests, { fields: [supportStatusHistory.supportRequestId], references: [supportRequests.id] }),
}));

export const searchLogsRelations = relations(searchLogs, ({ one }) => ({
  selectedArticle: one(articles, { fields: [searchLogs.selectedArticleId], references: [articles.id] }),
}));

export const adminUsersRelations = relations(adminUsers, ({ many }) => ({
  supportNotes: many(supportNotes),
  statusHistory: many(supportStatusHistory),
}));