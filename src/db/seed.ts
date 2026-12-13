import 'dotenv/config';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { products, categories, articles } from '../db/schema';
import { sql } from 'drizzle-orm';

const sqlDb = neon(process.env.DATABASE_URL!);

async function seed() {
  console.log('🌱 Seeding database...');

  // Check existing products
  const existing = await sqlDb`SELECT COUNT(*) FROM products`.catch(() => null);
  if (!existing) {
    console.log('⚠️  Could not connect to database. Check DATABASE_URL.');
    return;
  }

  // ─── PRODUCTS ───────────────────────────────────────────────────────────────
  const productData = await sqlDb`
    INSERT INTO products (name, slug, description, icon_url, status, display_order)
    VALUES
      ('Aide', 'aide', 'AI-powered coding assistant and developer productivity tool. Get intelligent code completions, explanations, and debugging assistance.', NULL, 'published', 1),
      ('Bro', 'bro', 'Real-time messaging and team communication platform. Chat, voice, and video for modern teams.', NULL, 'published', 2),
      ('OMIX Websites', 'omix-websites', 'Website builder and hosting platform. Create stunning websites with our drag-and-drop builder and managed hosting.', NULL, 'published', 3)
    ON CONFLICT (slug) DO UPDATE SET
      name = EXCLUDED.name,
      description = EXCLUDED.description,
      updated_at = NOW()
    RETURNING id, slug
  `;
  console.log('✅ Products created:', productData.length);

  // Create a mapping of product slug → id
  const productMap = new Map<string, string>();
  for (const row of productData) {
    productMap.set(row.slug, row.id);
  }

  const aideId = productMap.get('aide')!;
  const broId = productMap.get('bro')!;
  const websitesId = productMap.get('omix-websites')!;

  // ─── CATEGORIES ─────────────────────────────────────────────────────────────
  const categoryData = await sqlDb`
    INSERT INTO categories (name, slug, description, product_id, display_order)
    VALUES
      ('Getting Started', 'getting-started', 'Everything you need to get up and running quickly.', ${aideId}, 1),
      ('Account & Security', 'account-security', 'Manage your account, passwords, and security settings.', ${aideId}, 2),
      ('Billing & Plans', 'billing', 'Subscription management, invoices, and payment methods.', ${aideId}, 3),
      ('Getting Started', 'getting-started', 'Get started with Bro messaging and team communication.', ${broId}, 1),
      ('Channels & Messages', 'channels-messages', 'Organize conversations with channels, threads, and direct messages.', ${broId}, 2),
      ('Integrations', 'integrations', 'Connect Bro with your favorite tools and services.', ${broId}, 3),
      ('Getting Started', 'getting-started', 'Create your first website with OMIX Websites.', ${websitesId}, 1),
      ('Templates & Design', 'templates-design', 'Browse templates and customize your website design.', ${websitesId}, 2),
      ('Domains & Hosting', 'domains-hosting', 'Connect custom domains and manage hosting settings.', ${websitesId}, 3)
    ON CONFLICT (slug, product_id) DO UPDATE SET
      name = EXCLUDED.name,
      description = EXCLUDED.description,
      updated_at = NOW()
    RETURNING id, slug, product_id
  `;
  console.log('✅ Categories created:', categoryData.length);

  const catMap = new Map<string, string>();
  for (const row of categoryData) {
    catMap.set(`${row.product_id}-${row.slug}`, row.id);
  }

  // Helper to get category ID
  const getCatId = (productSlug: string, catSlug: string) =>
    catMap.get(`${productMap.get(productSlug)!}-${catSlug}`) ?? null;

  const authorId = '00000000-0000-0000-0000-000000000000';

  // ─── ARTICLES ──────────────────────────────────────────────────────────────
  const now = new Date().toISOString();
  const articleRows = [
    // AIDE articles
    {
      title: 'Getting Started with Aide',
      slug: 'getting-started-with-aide',
      summary: 'Learn how to install, configure, and use Aide for AI-assisted coding. This guide walks you through your first steps.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'What is Aide?' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Aide is an AI-powered coding assistant that helps developers write better code faster. It provides intelligent completions, explains code, helps debug issues, and suggests refactors.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Installation' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'You can install Aide as a VS Code extension, JetBrains plugin, or use the CLI. Download from your dashboard or install via your package manager.' }] },
          { type: 'codeBlock', attrs: { language: 'bash' }, content: [{ type: 'text', text: '# Install via CLI\nnpm install -g @omix/aide-cli\naide login' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Authentication' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'After installation, run aide login and follow the prompts. Enter your email and password, or sign in with Google or GitHub for SSO.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Your First Completion' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Start typing any code and Aide will suggest completions inline. Press Tab to accept a suggestion. You can also select from multiple suggestions using Ctrl+Space.' }] },
        ]
      },
      productId: aideId,
      categoryId: getCatId('aide', 'getting-started'),
      status: 'published',
      readingTime: 4,
      publishedAt: now,
    },
    {
      title: 'Setting Up Your Aide Account',
      slug: 'setting-up-your-aide-account',
      summary: 'Create your Aide account, configure preferences, and personalize your AI assistant experience.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Creating an Account' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Visit dashboard.omixsystems.store and click "Get Started". You can sign up with email, Google, or GitHub. A free tier is available with generous usage limits.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Configuring Preferences' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Navigate to Settings → Preferences to customize your experience. You can change the theme, language, keyboard shortcuts, and AI model preferences.' }] },
          { type: 'callout', attrs: { type: 'info' }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Tip: Enable "Stream completions" in settings for a smoother typing experience with real-time suggestions.' }] }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'API Keys' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Generate API keys under Settings → API Keys to use Aide programmatically. Keep your keys secure and never share them publicly.' }] },
        ]
      },
      productId: aideId,
      categoryId: getCatId('aide', 'account-security'),
      status: 'published',
      readingTime: 3,
      publishedAt: now,
    },
    {
      title: 'Aide Pricing and Plans',
      slug: 'aide-pricing-and-plans',
      summary: 'Compare Aide plans and find the right fit for your development workflow. Includes free tier, Pro, and Team plans.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Available Plans' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Aide offers three tiers: Free (50 completions/month), Pro ($15/month, unlimited completions + priority support), and Team ($49/month per seat, shared workspaces and analytics).' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Upgrading Your Plan' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Go to Settings → Billing and click "Upgrade Plan". Enter your payment details and confirm. Your subscription activates immediately and you\'re charged pro-rata for the current billing period.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Cancelling' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'You can cancel anytime from Settings → Billing. Your plan remains active until the end of the billing period and you won\'t be charged again.' }] },
        ]
      },
      productId: aideId,
      categoryId: getCatId('aide', 'billing'),
      status: 'published',
      readingTime: 3,
      publishedAt: now,
    },
    // BRO articles
    {
      title: 'Getting Started with Bro',
      slug: 'getting-started-with-bro',
      summary: 'Set up your Bro workspace, invite team members, and start communicating with channels and direct messages.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'What is Bro?' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Bro is a modern team communication platform with real-time messaging, voice, video calls, and powerful integrations. It replaces email threads and scattered chat apps with one organized workspace.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Creating a Workspace' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Sign up at bro.omixsystems.store and create your first workspace. Choose a name that reflects your team — this will be your team\'s home base.' }] },
          { type: 'codeBlock', attrs: { language: 'text' }, content: [{ type: 'text', text: 'Your workspace URL: https://bro.omixsystems.store/workspace/your-team-name' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Inviting Team Members' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Navigate to Settings → Members and click "Invite". Enter email addresses or share the invite link. Members receive an email with a secure sign-up link valid for 7 days.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Creating Your First Channel' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Channels organize conversations by topic, team, or project. Click the "+" button next to Channels and create #general, #engineering, #design, or any channel that fits your workflow.' }] },
        ]
      },
      productId: broId,
      categoryId: getCatId('bro', 'getting-started'),
      status: 'published',
      readingTime: 5,
      publishedAt: now,
    },
    {
      title: 'Channels, Threads, and Direct Messages',
      slug: 'channels-threads-direct-messages',
      summary: 'Learn the difference between channels, threads, and DMs — and when to use each for effective team communication.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Channels' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Channels are persistent rooms for team conversations. Public channels are visible to everyone in the workspace; private channels require an invite. Use channels for team-wide announcements, project discussions, or topic-based conversations.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Threads' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Threads let you reply to a specific message without cluttering the main channel. Click "Reply in thread" on any message to open the thread view. Threads keep discussions organized and make it easy to follow conversations.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Direct Messages' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'DMs are private one-on-one or small group conversations. Unlike channels, DMs are not visible to workspace admins. Use DMs for sensitive discussions, quick questions, or personal conversations.' }] },
          { type: 'callout', attrs: { type: 'tip' }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Pro tip: Pin important messages in channels using the message menu (⋯). Pinned messages are searchable and serve as a knowledge base for your team.' }] }] },
        ]
      },
      productId: broId,
      categoryId: getCatId('bro', 'channels-messages'),
      status: 'published',
      readingTime: 4,
      publishedAt: now,
    },
    {
      title: 'Bro Integrations',
      slug: 'bro-integrations',
      summary: 'Connect Bro with GitHub, Jira, Figma, and 100+ other tools to keep your team\'s workflow in one place.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Available Integrations' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Bro supports 100+ integrations including GitHub, GitLab, Jira, Linear, Figma, Google Drive, Notion, Slack, and more. Configure integrations from Settings → Integrations.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Setting Up GitHub Integration' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Navigate to Settings → Integrations → GitHub. Click "Connect" and authorize the Bro app in GitHub. You can then configure which repositories to link and choose which events trigger notifications.' }] },
          { type: 'codeBlock', attrs: { language: 'text' }, content: [{ type: 'text', text: '# Example: Receive GitHub PR notifications in a channel\n/settings/integrations/github\n→ Add channel: #engineering\n→ Events: Pull requests, Reviews, Comments' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Custom Webhooks' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Send any event to Bro using webhooks. Configure incoming webhooks from Settings → Integrations → Webhooks to post messages from your own tools or CI/CD pipelines.' }] },
        ]
      },
      productId: broId,
      categoryId: getCatId('bro', 'integrations'),
      status: 'published',
      readingTime: 5,
      publishedAt: now,
    },
    // OMIX WEBSITES articles
    {
      title: 'Getting Started with OMIX Websites',
      slug: 'getting-started-with-omix-websites',
      summary: 'Learn how to create your first website, choose a template, and publish it live in minutes.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'What is OMIX Websites?' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'OMIX Websites is a drag-and-drop website builder with managed hosting. No coding required — create professional websites using our library of templates and customizable blocks.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Creating Your First Website' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Log in at websites.omixsystems.store and click "New Website". Choose from 50+ templates across categories: business, portfolio, e-commerce, blog, and landing pages.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'The Editor Interface' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'The editor has three main areas: the left sidebar (blocks, pages, settings), the canvas (your website), and the right panel (block properties). Click any element to edit it.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Publishing' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Click "Publish" in the top-right corner to make your site live. Your site gets a free *.omixsites.com subdomain. Upgrade to connect your own domain.' }] },
          { type: 'callout', attrs: { type: 'info' }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'All changes auto-save as you work. Click "Publish" when you\'re ready to go live.' }] }] },
        ]
      },
      productId: websitesId,
      categoryId: getCatId('omix-websites', 'getting-started'),
      status: 'published',
      readingTime: 5,
      publishedAt: now,
    },
    {
      title: 'Templates and Design Customization',
      slug: 'templates-design-customization',
      summary: 'Browse all available templates, customize colors, fonts, and layout, and create a unique brand identity for your website.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Choosing a Template' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Browse templates by category or search for a specific style. Every template is fully customizable — you can change everything from colors and fonts to layout and content.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Brand Colors' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Go to Design → Colors to set your brand palette. Choose a primary color, secondary color, and accent. These colors automatically apply to buttons, links, and design elements.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Typography' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Customize fonts from Design → Typography. Choose a heading font and body font from our curated Google Fonts library. Set base font sizes for mobile and desktop.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Custom CSS' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'For advanced customization, add custom CSS from Settings → Advanced → Custom CSS. This lets you override any style for complete design control.' }] },
        ]
      },
      productId: websitesId,
      categoryId: getCatId('omix-websites', 'templates-design'),
      status: 'published',
      readingTime: 4,
      publishedAt: now,
    },
    {
      title: 'Connecting a Custom Domain',
      slug: 'connecting-custom-domain',
      summary: 'Connect your own domain name to your OMIX Websites site. Covers DNS setup, SSL certificates, and subdomain configuration.',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Domain Requirements' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Any domain registered at any registrar works with OMIX Websites. Domains purchased through OMIX get automatic DNS configuration. For external domains, you\'ll need to update your DNS records.' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Connecting Your Domain' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Go to Settings → Domain → Custom Domain. Enter your domain name (e.g., example.com) and click "Connect". We\'ll show you the DNS records to add at your registrar.' }] },
          { type: 'codeBlock', attrs: { language: 'text' }, content: [{ type: 'text', text: '# Add these DNS records at your registrar:\nType: A\nName: @\nValue: 76.76.21.21\n\nType: CNAME\nName: www\nValue: cname.omixsites.com' }] },
          { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'SSL Certificates' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Every custom domain gets a free SSL certificate (HTTPS) powered by Let\'s Encrypt. Certificates auto-renew before expiration. Your site is secure by default.' }] },
          { type: 'callout', attrs: { type: 'tip' }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'DNS changes can take up to 48 hours to propagate globally. Most changes take effect within 1-2 hours.' }] }] },
        ]
      },
      productId: websitesId,
      categoryId: getCatId('omix-websites', 'domains-hosting'),
      status: 'published',
      readingTime: 4,
      publishedAt: now,
    },
  ];

  // Insert articles
  for (const article of articleRows) {
    await sqlDb`
      INSERT INTO articles (title, slug, summary, content_json, product_id, category_id, author_id, status, reading_time, published_at, created_at, updated_at)
      VALUES (
        ${article.title},
        ${article.slug},
        ${article.summary},
        ${JSON.stringify(article.contentJson)}::jsonb,
        ${article.productId},
        ${article.categoryId},
        ${authorId},
        ${article.status},
        ${article.readingTime},
        ${article.publishedAt}::timestamptz,
        ${now}::timestamptz,
        ${now}::timestamptz
      )
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        summary = EXCLUDED.summary,
        content_json = EXCLUDED.content_json,
        updated_at = NOW()
    `.catch(err => console.error(`Failed to insert article "${article.title}":`, err.message));
  }

  console.log(`✅ ${articleRows.length} articles seeded`);
  console.log('🎉 Seeding complete!');
}

seed().catch(console.error);