# OMIX Help Center - Enterprise Upgrade Plan

## Research Summary: Top Enterprise Help Centers

| Feature | Stripe | Linear | Notion | GitHub | Vercel | **OMIX (Current)** |
|---------|--------|--------|--------|--------|--------|-------------------|
| **Search** | ✅ Prominent | ❌ (Cmd+K) | ✅ Prominent | ✅ Prominent | ✅ Prominent | ✅ Homepage only |
| **Sidebar Nav** | ❌ | ❌ | ✅ | ❌ (Top nav) | ✅ | ❌ |
| **Table of Contents** | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| **Breadcrumbs** | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| **Article Feedback** | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **Author/Updated By** | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| **Last Updated** | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| **Reading Time** | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ |
| **Prev/Next Nav** | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ |
| **Code Blocks** | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| **Callouts/Alerts** | ✅ | ❌ | ✅ | ✅ | ✅ | ⚠️ (Partial) |
| **Dark Mode** | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Rich Content** | ✅ | ⚠️ | ✅ | ✅ | ✅ | ⚠️ (751 chars) |

---

## Current State Assessment

### ✅ What We Have (Foundation)
- Homepage with hero, search, product/category/article cards
- Product pages with featured articles, categories, popular, recent
- Category pages with article listings
- Article listing & detail pages with breadcrumbs
- Search page with filters
- Contact form (Formspree) + WhatsApp + Email + Social links
- Dark mode toggle
- Sticky header with theme selector
- Double-bezel card design system
- Spring animations, staggered reveals
- SEO: robots.txt, sitemap.xml, health endpoint

### ❌ Critical Missing (Enterprise Gaps)

| Priority | Feature | Description |
|----------|---------|-------------|
| **P0** | **Rich Article Content** | Current: ~750 chars. Target: 3,000-10,000 chars with steps, code, images |
| **P0** | **Table of Contents** | Auto-generated from H2/H3, sticky on scroll |
| **P0** | **Article Feedback** | "Was this helpful?" Yes/No + optional comment |
| **P0** | **Last Updated / Author** | Show who updated and when |
| **P0** | **Syntax Highlighted Code** | Prism/Shiki for code blocks with copy button |
| **P1** | **Prev/Next Article** | Contextual navigation within category |
| **P1** | **Sidebar Navigation** | Collapsible sidebar on article pages |
| **P1** | **Header Search** | Global search accessible from any page |
| **P1** | **Reading Time** | Display estimated read time |
| **P1** | **Callout/Alert Components** | Info, Warning, Danger, Success, Tip boxes |
| **P2** | **Version Selector** | Dropdown for product versions |
| **P2** | **Article Collections** | "Getting Started", "Advanced", "Troubleshooting" |
| **P2** | **Search Analytics** | Track popular searches, zero-results |
| **P2** | **In-Article Search** | Cmd+K to search within article |
| **P2** | **Print/PDF Export** | Generate PDF of article |

---

## Content Gap Analysis

### Current: 9 Articles (3 per product)
| Product | Articles | Avg Length | Status |
|---------|----------|------------|--------|
| Aide | 3 | ~750 chars | Thin |
| Bro | 3 | ~850 chars | Thin |
| OMIX Websites | 3 | ~840 chars | Thin |

### Target: 40+ Articles (Enterprise Scale)
| Product | Categories | Target Articles | Content Types |
|---------|------------|-----------------|---------------|
| **Aide** | 5 | 15 | Quickstart (3), Core Concepts (4), Features (4), Integrations (2), Troubleshooting (2) |
| **Bro** | 5 | 15 | Quickstart (3), Workspace (3), Channels (3), Voice/Video (2), Admin (2), Integrations (2) |
| **OMIX Websites** | 5 | 10 | Quickstart (2), Editor (3), Templates (2), Deployment (2), Custom Domain (1) |

---

## Design Upgrade Plan

### 1. Typography System (Match Enterprise Standards)
```
Current: Newsreader (serif) + Geist Sans + Geist Mono
Target:  Inter/Inter Variable (system) for body, Newsreader for headlines
Rationale: GitHub (Mona Sans), Vercel (Inter), Linear (Inter), Notion (NotionInter)
- H1: 56-64px, weight 500-600, letter-spacing -0.04em
- H2: 32-40px, weight 500
- H3: 24px, weight 500
- Body: 16px, line-height 1.7
- Code: 14px, Geist Mono
```

### 2. Layout Architecture
```
┌─────────────────────────────────────────────────────────────┐
│ Header (64px) - Sticky, Global Search, Theme, User Menu    │
├──────────────────┬──────────────────────────────────────────┤
│ Sidebar (280px)  │ Main Content (max-w-4xl)                │
│ - TOC (sticky)   │ - Breadcrumbs                           │
│ - Category Nav   │ - Article Header (title, meta, actions) │
│ - Version Select │ - Article Body (prose + components)     │
│                  │ - Feedback + Prev/Next                  │
└──────────────────┴──────────────────────────────────────────┘
```

### 3. Color System (Keep Warm Monochrome + Add Semantic)
```
--color-success: 142 76% 36%  (green for success callouts)
--color-warning: 38 92% 50%   (amber for warnings)
--color-danger:   0 84% 60%   (red for errors)
--color-info:     221 83% 53% (blue for info)
```

### 4. Component Library Additions
- `TableOfContents` - Auto-generated, sticky
- `ArticleFeedback` - Yes/No + comment
- `ArticleMeta` - Author, updated, reading time, version
- `CodeBlock` - Shiki highlighting, copy button, filename
- `Callout` - 5 variants with icons
- `PrevNextNav` - Category-aware navigation
- `Sidebar` - Collapsible, responsive
- `HeaderSearch` - Global Cmd+K search
- `VersionSelector` - Dropdown with versions

---

## Implementation Phases

### Phase 1: Content Foundation (Week 1)
- [ ] Expand seed data: 9 → 40+ articles with rich content
- [ ] Add code examples, step-by-step guides, screenshots placeholders
- [ ] Create content style guide (voice, formatting, structure)
- [ ] Add article metadata: author, updatedAt, readingTime, version

### Phase 2: Article Experience (Week 1-2)
- [ ] Table of Contents component
- [ ] Article feedback system (store in DB)
- [ ] Syntax highlighting (Shiki) + copy button
- [ ] Callout/Alert components
- [ ] Last updated + author display
- [ ] Reading time calculation

### Phase 3: Navigation & Discovery (Week 2)
- [ ] Sidebar navigation on articles
- [ ] Prev/Next article navigation
- [ ] Header global search (Cmd+K)
- [ ] Category sidebar on listing pages
- [ ] Version selector

### Phase 4: Design Polish (Week 2-3)
- [ ] Typography system upgrade
- [ ] Layout: two-column article pages
- [ ] Dark mode refinements
- [ ] Print stylesheet
- [ ] Loading skeletons for all states

### Phase 5: Analytics & Scale (Week 3)
- [ ] Search analytics dashboard
- [ ] Article view tracking
- [ ] Feedback analytics
- [ ] Zero-results search alerts
- [ ] SEO: structured data, meta tags

---

## Technical Architecture

### Database Schema Additions
```sql
-- Article feedback
CREATE TABLE article_feedback (
  id UUID PRIMARY KEY,
  article_id UUID REFERENCES articles(id),
  helpful BOOLEAN NOT NULL,
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Article views (extend existing)
ALTER TABLE articles ADD COLUMN view_count INT DEFAULT 0;
ALTER TABLE articles ADD COLUMN last_updated_by UUID REFERENCES users(id);
ALTER TABLE articles ADD COLUMN version VARCHAR(20) DEFAULT '1.0';
```

### API Endpoints Needed
```
POST   /api/articles/[slug]/feedback
GET    /api/articles/[slug]/feedback/stats
POST   /api/articles/[slug]/view
GET    /api/search/analytics
GET    /api/articles/[slug]/toc
```

### Content Pipeline
```
Markdown/MDX files → Build-time processing → Database seed
→ Runtime rendering with components
```

---

## Success Metrics

| Metric | Current | Target (3 months) |
|--------|---------|-------------------|
| Articles published | 9 | 50+ |
| Avg article length | 750 chars | 4,000+ chars |
| Search coverage | Basic | Full-text + filters |
| Article feedback rate | 0% | >2% |
| Pages with TOC | 0% | 100% |
| Code examples | 0 | 100+ |
| Zero-result searches | Unknown | <5% |
| Load time | <3s | <1.5s |

---

## Next Steps (Immediate)

1. **Review this plan** - Approve scope and priorities
2. **Content sprint** - Write/expand 15 high-priority articles
3. **Component sprint** - Build TOC, Feedback, CodeBlock, Callout
4. **Layout sprint** - Two-column article pages with sidebar
5. **Launch** - Deploy Phase 2+3 together

---

## Design References (Moodboard)

| Element | Reference | Why |
|---------|-----------|-----|
| Hero/Search | Stripe Support | Prominent, focused |
| Article Layout | GitHub Docs | TOC + breadcrumbs + meta |
| Sidebar Nav | Vercel Docs | Collapsible, version selector |
| Dark Mode | Linear Docs | System-aware, beautiful |
| Code Blocks | Vercel/Linear | Shiki, copy button, line numbers |
| Callouts | Notion | Colorful, icon-driven |
| Feedback | GitHub | Simple Yes/No + optional comment |