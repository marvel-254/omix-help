// Enterprise Help Center Seed Data
// Run with: npx tsx src/db/seed.ts

import { db } from '@/lib/db';
import { products, categories, articles, articleKeywords } from '@/db/schema';
import { eq } from 'drizzle-orm';

const tipTapDoc = (content: string) => ({
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        { type: 'text', text: content },
      ],
    },
  ],
});

const heading = (level: 1 | 2 | 3, text: string) => ({
  type: 'heading',
  attrs: { level },
  content: [{ type: 'text', text }],
});

const paragraph = (text: string, marks: any[] = []) => ({
  type: 'paragraph',
  content: [{ type: 'text', text, marks }],
});

const bold = (text: string) => ({ type: 'text', text, marks: [{ type: 'bold' }] });
const italic = (text: string) => ({ type: 'text', text, marks: [{ type: 'italic' }] });
const code = (text: string) => ({ type: 'text', text, marks: [{ type: 'code' }] });
const link = (text: string, href: string) => ({ type: 'text', text, marks: [{ type: 'link', attrs: { href } }] });

const bulletList = (items: string[]) => ({
  type: 'bulletList',
  content: items.map(item => ({
    type: 'listItem',
    content: [paragraph(item)],
  })),
});

const orderedList = (items: string[]) => ({
  type: 'orderedList',
  content: items.map((item, index) => ({
    type: 'listItem',
    content: [paragraph(item)],
  })),
});

const codeBlock = (code: string, language: string = 'typescript') => ({
  type: 'codeBlock',
  attrs: { language },
  content: [{ type: 'text', text: code }],
});

const callout = (type: 'info' | 'warning' | 'tip' | 'danger', title: string, content: string) => ({
  type: 'callout',
  attrs: { type, title },
  content: [
    {
      type: 'paragraph',
      content: [{ type: 'text', text: content }],
    },
  ],
});

const table = (headers: string[], rows: string[][]) => ({
  type: 'table',
  content: [
    {
      type: 'tableRow',
      content: headers.map(h => ({
        type: 'tableHeader',
        content: [{ type: 'paragraph', content: [{ type: 'text', text: h }] }],
      })),
    },
    ...rows.map(row => ({
      type: 'tableRow',
      content: row.map(cell => ({
        type: 'tableCell',
        content: [{ type: 'paragraph', content: [{ type: 'text', text: cell }] }],
      })),
    })),
  ],
});

const blockquote = (text: string, attribution?: string) => ({
  type: 'blockquote',
  content: [
    {
      type: 'paragraph',
      content: [{ type: 'text', text }],
    },
    ...(attribution ? [{
      type: 'paragraph',
      content: [{ type: 'text', text: `— ${attribution}`, marks: [{ type: 'italic' }] }],
    }] : []),
  ],
});

const image = (src: string, alt: string, caption?: string) => ({
  type: 'image',
  attrs: { src, alt },
  content: caption ? [{
    type: 'figcaption',
    content: [{ type: 'paragraph', content: [{ type: 'text', text: caption }] }],
  }] : [],
});

const horizontalRule = () => ({ type: 'horizontalRule' });

const doc = (...content: any[]) => ({ type: 'doc', content });

const p = (...content: any[]) => ({ type: 'paragraph', content });

const h2 = (text: string) => heading(2, text);
const h3 = (text: string) => heading(3, text);

// Product 1: Aide
const aideProduct = {
  id: 'aide-product-id',
  name: 'Aide',
  slug: 'aide',
  description: 'AI-powered customer support platform that automates ticket resolution, suggests responses, and learns from your knowledge base.',
  iconUrl: '/icons/aide.svg',
  status: 'published' as const,
  displayOrder: 1,
};

// Product 2: Bro
const broProduct = {
  id: 'bro-product-id',
  name: 'Bro',
  slug: 'bro',
  description: 'Modern team communication platform with channels, threads, direct messages, and powerful integrations for productive collaboration.',
  iconUrl: '/icons/bro.svg',
  status: 'published' as const,
  displayOrder: 2,
};

// Product 3: OMIX Websites
const websitesProduct = {
  id: 'websites-product-id',
  name: 'OMIX Websites',
  slug: 'omix-websites',
  description: 'Build and deploy professional websites with drag-and-drop simplicity. Templates, custom domains, and global CDN included.',
  iconUrl: '/icons/omix-websites.svg',
  status: 'published' as const,
  displayOrder: 3,
};

const allProducts = [aideProduct, broProduct, websitesProduct];

// Categories for Aide
const aideCategories = [
  { id: 'aide-cat-1', name: 'Getting Started', slug: 'getting-started', description: 'Quick start guides and onboarding for new Aide users', productId: aideProduct.id, displayOrder: 1 },
  { id: 'aide-cat-2', name: 'AI Configuration', slug: 'ai-configuration', description: 'Configure AI models, training data, and automation rules', productId: aideProduct.id, displayOrder: 2 },
  { id: 'aide-cat-3', name: 'Integrations', slug: 'integrations', description: 'Connect Aide with your existing tools and workflows', productId: aideProduct.id, displayOrder: 3 },
  { id: 'aide-cat-4', name: 'Analytics & Reports', slug: 'analytics-reports', description: 'Track performance metrics and generate insights', productId: aideProduct.id, displayOrder: 4 },
];

// Categories for Bro
const broCategories = [
  { id: 'bro-cat-1', name: 'Getting Started', slug: 'getting-started', description: 'Set up your workspace and invite your team', productId: broProduct.id, displayOrder: 1 },
  { id: 'bro-cat-2', name: 'Channels & Threads', slug: 'channels-threads', description: 'Organize conversations with channels and threaded replies', productId: broProduct.id, displayOrder: 2 },
  { id: 'bro-cat-3', name: 'Direct Messages', slug: 'direct-messages', description: 'Private conversations and group DMs', productId: broProduct.id, displayOrder: 3 },
  { id: 'bro-cat-4', name: 'Integrations & Bots', slug: 'integrations-bots', description: 'Extend Bro with apps, webhooks, and custom bots', productId: broProduct.id, displayOrder: 4 },
];

// Categories for OMIX Websites
const websitesCategories = [
  { id: 'web-cat-1', name: 'Getting Started', slug: 'getting-started', description: 'Create your first website in minutes', productId: websitesProduct.id, displayOrder: 1 },
  { id: 'web-cat-2', name: 'Templates & Design', slug: 'templates-design', description: 'Choose and customize professional templates', productId: websitesProduct.id, displayOrder: 2 },
  { id: 'web-cat-3', name: 'Content Management', slug: 'content-management', description: 'Manage pages, blog posts, and media library', productId: websitesProduct.id, displayOrder: 3 },
  { id: 'web-cat-4', name: 'Deployment & Hosting', slug: 'deployment-hosting', description: 'Publish to custom domains with global CDN', productId: websitesProduct.id, displayOrder: 4 },
];

const allCategories = [...aideCategories, ...broCategories, ...websitesCategories];

// Helper to create rich TipTap content for articles
function createArticleContent(sections: any[]) {
  return { type: 'doc', content: sections };
}

const articlesData = [
  // AIDE ARTICLES
  {
    id: 'aide-art-1',
    title: 'Getting Started with Aide',
    slug: 'getting-started-with-aide',
    summary: 'Learn how to set up your Aide account, connect your support channels, and start automating customer responses in minutes.',
    productId: aideProduct.id,
    categoryId: 'aide-cat-1',
    status: 'published' as const,
    isFeatured: true,
    readingTime: 8,
    seoTitle: 'Getting Started with Aide - Quick Setup Guide',
    seoDescription: 'Set up Aide in minutes. Connect support channels, configure AI, and automate customer responses.',
    publishedAt: new Date('2024-01-15'),
    contentJson: createArticleContent([
      h2('Welcome to Aide'),
      p(bold('Aide') + ' is an AI-powered customer support platform that helps you automate ticket resolution, suggest accurate responses, and continuously learn from your knowledge base. This guide walks you through the initial setup process.'),
      h2('Step 1: Create Your Account'),
      p('Visit ', link('app.aide.com', 'https://app.aide.com'), ' and sign up using your work email. You\'ll receive a verification email — click the link to activate your account.'),
      callout('tip', 'Pro Tip', 'Use your company domain email for better deliverability and team collaboration features.'),
      h2('Step 2: Connect Support Channels'),
      p('Aide integrates with popular help desk platforms:'),
      bulletList([
        'Zendesk — Native two-way sync',
        'Intercom — Real-time conversation import',
        'Freshdesk — Ticket and contact sync',
        'Email — Forward support emails to your Aide inbox',
        'API — Custom integrations via REST/GraphQL',
      ]),
      h3('Zendesk Setup Example'),
      codeBlock(`# In Aide Dashboard > Integrations > Zendesk
1. Click "Connect Zendesk"
2. Enter your subdomain (e.g., company.zendesk.com)
3. Authorize with admin credentials
4. Select ticket fields to sync
5. Enable "Auto-reply" for Tier 1 tickets`),
      h2('Step 3: Import Knowledge Base'),
      p('Aide learns from your existing documentation. You can import from:'),
      bulletList([
        'Zendesk Guide / Help Center',
        'Intercom Articles',
        'Notion workspaces',
        'Confluence spaces',
        'PDF and Markdown files',
        'Public URLs (auto-crawled weekly)',
      ]),
      callout('info', 'Training Time', 'Initial AI training takes 10-30 minutes depending on knowledge base size. You\'ll receive an email when the model is ready.'),
      h2('Step 4: Configure Automation Rules'),
      p('Define when Aide should auto-reply vs. suggest responses to agents:'),
      table(
        ['Rule Type', 'Condition', 'Action'],
        [
          ['Confidence > 90%', 'High-confidence matches', 'Auto-reply & resolve'],
          ['Confidence 70-90%', 'Good matches', 'Suggest to agent'],
          ['Confidence < 70%', 'Low confidence', 'Route to human'],
          ['VIP Customer', 'Tag: enterprise', 'Always route to human'],
        ]
      ),
      h2('Step 5: Test & Launch'),
      p('Before going live:'),
      orderedList([
        'Send test tickets from a staging account',
        'Review AI suggestions in the "Agent Assist" panel',
        'Adjust confidence thresholds based on accuracy',
        'Enable "Auto-reply" for your highest-confidence categories',
        'Monitor the "Automation Rate" dashboard for the first week',
      ]),
      h2('Next Steps'),
      bulletList([
        link('Setting Up Your Aide Account', '/articles/setting-up-your-aide-account') + ' — Configure team roles, SLAs, and branding',
        link('Aide Pricing and Plans', '/articles/aide-pricing-and-plans') + ' — Choose the right plan for your team size',
        link('Aide Integrations Guide', '/articles/aide-integrations') + ' — Deep dive into all available integrations',
      ]),
      callout('warning', 'Important', 'Auto-reply only works for tickets created after you enable it. Historical tickets are not affected.'),
    ]),
    keywords: ['getting started', 'setup', 'onboarding', 'zendesk', 'intercom', 'integration'],
  },
  {
    id: 'aide-art-2',
    title: 'Setting Up Your Aide Account',
    slug: 'setting-up-your-aide-account',
    summary: 'Configure team roles, SLAs, branding, and advanced settings to tailor Aide to your support workflow.',
    productId: aideProduct.id,
    categoryId: 'aide-cat-1',
    status: 'published' as const,
    isFeatured: true,
    readingTime: 12,
    seoTitle: 'Aide Account Setup - Team Roles, SLAs & Branding',
    seoDescription: 'Configure team roles, SLAs, custom branding, and advanced settings for your Aide account.',
    publishedAt: new Date('2024-01-20'),
    contentJson: createArticleContent([
      h2('Account Configuration Overview'),
      p('After completing the initial setup, fine-tune your Aide account to match your support operations.'),
      h2('Team Roles & Permissions'),
      p('Aide supports four role levels with granular permissions:'),
      table(
        ['Role', 'Permissions', 'Best For'],
        [
          ['Owner', 'Full access + billing + delete account', 'Founder / Primary admin'],
          ['Admin', 'All settings except billing/delete', 'Support leads, ops managers'],
          ['Agent', 'Handle tickets, view analytics', 'Support team members'],
          ['Viewer', 'Read-only analytics & reports', 'Leadership, stakeholders'],
        ]
      ),
      h3('Inviting Team Members'),
      codeBlock(`# Settings > Team > Invite Member
1. Enter email address
2. Select role (Agent recommended for most)
3. Assign to specific brands (if multi-brand)
4. Send invitation — expires in 7 days`),
      h2('Service Level Agreements (SLAs)'),
      p('Define response and resolution targets by priority:'),
      table(
        ['Priority', 'First Response', 'Resolution', 'Business Hours'],
        [
          ['Critical (P0)', '15 minutes', '2 hours', '24/7'],
          ['High (P1)', '1 hour', '4 hours', 'Business hours'],
          ['Normal (P2)', '4 hours', '24 hours', 'Business hours'],
          ['Low (P3)', '24 hours', '72 hours', 'Business hours'],
        ]
      ),
      callout('tip', 'SLA Breach Alerts', 'Configure Slack/email notifications when tickets approach 80% of SLA threshold.'),
      h2('Branding & Customization'),
      p('Customize the customer-facing experience:'),
      bulletList([
        'Logo & favicon for email notifications',
        'Primary brand color (used in UI accents)',
        'Custom domain for help center (e.g., help.yourcompany.com)',
        'Email templates — HTML/CSS editor with variables',
        'Portal CSS — Advanced styling for embedded widget',
      ]),
      h3('Email Template Variables'),
      codeBlock(`Available variables in email templates:
{{ticket.id}}          — Ticket reference (e.g., #1234)
{{ticket.subject}}     — Ticket subject line
{{customer.name}}      — Customer full name
{{customer.email}}     — Customer email
{{agent.name}}         — Assigned agent name
{{portal.url}}         — Help center URL
{{ticket.url}}         — Direct ticket link
{{sla.due}}            — SLA due date/time`),
      h2('Advanced Settings'),
      bulletList([
        'Business hours & timezone per brand',
        'Holiday calendars (pause SLAs)',
        'Auto-assignment rules (round-robin, skills-based)',
        'Ticket forms — Custom fields per issue type',
        'CSAT surveys — Trigger conditions & questions',
        'Webhook endpoints for real-time events',
      ]),
      callout('info', 'Multi-Brand Support', 'Each brand gets independent settings: knowledge base, SLAs, branding, team, and channels. Perfect for companies with multiple products.'),
    ]),
    keywords: ['account setup', 'team roles', 'sla', 'branding', 'permissions', 'multi-brand'],
  },
  {
    id: 'aide-art-3',
    title: 'Aide Pricing and Plans',
    slug: 'aide-pricing-and-plans',
    summary: 'Compare Aide pricing tiers — Starter, Professional, and Enterprise — with feature breakdowns and FAQ.',
    productId: aideProduct.id,
    categoryId: 'aide-cat-1',
    status: 'published' as const,
    isFeatured: false,
    readingTime: 6,
    seoTitle: 'Aide Pricing - Plans & Feature Comparison',
    seoDescription: 'Compare Aide pricing plans: Starter, Professional, Enterprise. Features, limits, and FAQ.',
    publishedAt: new Date('2024-02-01'),
    contentJson: createArticleContent([
      h2('Simple, Transparent Pricing'),
      p('All plans include a 14-day free trial. No credit card required.'),
      h2('Plan Comparison'),
      table(
        ['Feature', 'Starter', 'Professional', 'Enterprise'],
        [
          ['Monthly Price (per agent)', '$29', '$59', 'Custom'],
          ['AI Auto-replies/month', '500', '5,000', 'Unlimited'],
          ['Agent Assist suggestions', 'Unlimited', 'Unlimited', 'Unlimited'],
          ['Knowledge base articles', '100', '1,000', 'Unlimited'],
          ['Integrations', '3', '10', 'Unlimited'],
          ['Team members', 'Up to 5', 'Up to 25', 'Unlimited'],
          ['Brands', '1', '3', 'Unlimited'],
          ['SLA management', 'Basic', 'Advanced', 'Custom'],
          ['Custom domain', '❌', '✅', '✅'],
          ['SSO (SAML/OIDC)', '❌', '❌', '✅'],
          ['Audit logs', '❌', '7 days', '90 days'],
          ['Dedicated support', 'Email', 'Priority + Slack', '24/7 Phone + Slack'],
          ['Custom AI training', '❌', 'Monthly', 'Weekly'],
          ['Data residency options', '❌', '❌', '✅'],
        ]
      ),
      h2('What Counts as an "Agent"?'),
      p('Any team member with the Agent or Admin role. Viewers are free on all plans.'),
      h2('AI Usage Details'),
      bulletList([
        'Auto-replies: Counted when AI sends a response without human review',
        'Agent Assist: Unlimited — suggestions shown to agents don\'t count',
        'Training: Included in all plans; retrain anytime from Settings > AI',
        'Overage: $0.10 per additional auto-reply (Professional+ only)',
      ]),
      callout('tip', 'Seasonal Spikes', 'Enable "Burst Mode" in Settings > Billing to automatically allow 2x auto-replies during peak periods (Black Friday, product launches).'),
      h2('Billing FAQ'),
      h3('Can I switch plans mid-cycle?'),
      p('Yes. Upgrades take effect immediately with prorated billing. Downgrades apply at the next billing cycle.'),
      h3('Is there a non-profit discount?'),
      p('Yes! Registered non-profits get 50% off Professional plans. Contact sales with your 501(c)(3) documentation.'),
      h3('What payment methods do you accept?'),
      p('Credit card (Stripe), ACH/wire for Enterprise annual contracts, Purchase orders for Enterprise only.'),
      h3('Is there an on-premise option?'),
      p('Enterprise plans support VPC deployment and data residency in EU/US/APAC. Contact sales for architecture review.'),
    ]),
    keywords: ['pricing', 'plans', 'billing', 'cost', 'subscription', 'enterprise', 'non-profit'],
  },
  {
    id: 'aide-art-4',
    title: 'Aide Integrations Guide',
    slug: 'aide-integrations',
    summary: 'Complete guide to integrating Aide with Zendesk, Intercom, Freshdesk, Slack, Salesforce, and custom APIs.',
    productId: aideProduct.id,
    categoryId: 'aide-cat-3',
    status: 'published' as const,
    isFeatured: false,
    readingTime: 15,
    seoTitle: 'Aide Integrations - Zendesk, Intercom, Slack, Salesforce & More',
    seoDescription: 'Integrate Aide with your stack. Step-by-step guides for Zendesk, Intercom, Freshdesk, Slack, Salesforce, and custom APIs.',
    publishedAt: new Date('2024-02-10'),
    contentJson: createArticleContent([
      h2('Integration Overview'),
      p('Aide connects to your stack in three ways: native integrations (two-way sync), webhook events (real-time), and REST/GraphQL API (custom).'),
      h2('Native Integrations'),
      h3('Zendesk (Best Support)'),
      bulletList([
        'Two-way ticket sync (status, assignee, tags, custom fields)',
        'Help Center article import (auto-sync daily)',
        'Side app — Agent Assist panel inside Zendesk',
        'Trigger actions: auto-reply, internal note, tag, assign',
        'Webhook events: ticket.created, ticket.updated, ticket.solved',
      ]),
      h3('Intercom'),
      bulletList([
        'Conversation import (inbox, tags, assignee)',
        'Articles sync from Intercom Help Center',
        'Messenger widget — Aide responses appear inline',
        'Custom attributes mapping for segmentation',
      ]),
      h3('Freshdesk'),
      bulletList([
        'Ticket sync with custom field mapping',
        'Solution articles import',
        'Scenario automations (Freshdesk automations + Aide AI)',
      ]),
      h2('Communication Integrations'),
      h3('Slack'),
      bulletList([
        'Channel notifications for new tickets, SLA breaches, CSAT',
        'Slack Connect — collaborate with customers in shared channels',
        '/aide slash command — search KB, create tickets, check status',
        'Thread replies sync back to Aide as internal notes',
      ]),
      h3('Microsoft Teams'),
      bulletList([
        'Equivalent feature parity with Slack integration',
        'Adaptive Cards for rich ticket previews',
      ]),
      h2('CRM & Platform Integrations'),
      h3('Salesforce'),
      bulletList([
        'Case sync (bidirectional)',
        'Contact/Account linking',
        'Flow/Process Builder triggers',
        'Lightning Component for Agent Assist in Service Cloud',
      ]),
      h3('HubSpot'),
      bulletList([
        'Ticket ↔ Deal/Contact association',
        'Workflow enrollment on ticket events',
        'Custom property mapping',
      ]),
      h2('Developer Tools'),
      h3('REST API'),
      codeBlock(`# Create a ticket via API
curl -X POST https://api.aide.com/v1/tickets \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "subject": "API Test Ticket",
    "description": "Created via REST API",
    "customer": { "email": "user@example.com", "name": "Test User" },
    "priority": "normal",
    "tags": ["api", "test"]
  }'`),
      h3('GraphQL API'),
      codeBlock(`# Query tickets with AI suggestions
query GetTicket($id: ID!) {
  ticket(id: $id) {
    id
    subject
    status
    aiSuggestions {
      confidence
      response
      sourceArticles { title url }
    }
  }
}`),
      h3('Webhooks'),
      p('Receive real-time events at your endpoint:'),
      bulletList([
        'ticket.created, ticket.updated, ticket.resolved',
        'ai.auto_reply_sent, ai.suggestion_generated',
        'kb.article_published, kb.article_updated',
        'Retry logic: exponential backoff (1m, 5m, 15m, 1h, 6h)',
        'Signature verification: HMAC-SHA256 with shared secret',
      ]),
      callout('warning', 'Rate Limits', 'API: 100 requests/second per workspace. Webhooks: 1,000 events/minute. Exceeding returns 429 with Retry-After header.'),
    ]),
    keywords: ['integrations', 'zendesk', 'intercom', 'freshdesk', 'slack', 'salesforce', 'api', 'webhooks', 'graphql'],
  },

  // BRO ARTICLES
  {
    id: 'bro-art-1',
    title: 'Getting Started with Bro',
    slug: 'getting-started-with-bro',
    summary: 'Set up your Bro workspace, invite teammates, configure notifications, and start collaborating in channels.',
    productId: broProduct.id,
    categoryId: 'bro-cat-1',
    status: 'published' as const,
    isFeatured: true,
    readingTime: 10,
    seoTitle: 'Getting Started with Bro - Workspace Setup Guide',
    seoDescription: 'Create your Bro workspace, invite team members, configure channels and notifications.',
    publishedAt: new Date('2024-01-18'),
    contentJson: createArticleContent([
      h2('Welcome to Bro'),
      p(bold('Bro') + ' is a modern team communication platform designed for focused collaboration. Channels keep topics organized, threads keep conversations readable, and integrations bring your tools into one place.'),
      h2('Step 1: Create Your Workspace'),
      p('Go to ', link('app.bro.com', 'https://app.bro.com'), ' and click "Create Workspace". Choose a workspace URL (e.g., yourcompany.bro.com) — this becomes your team\'s home.'),
      callout('tip', 'Workspace URL', 'Pick something short and memorable. You can change it later in Settings > General, but all invite links will update.'),
      h2('Step 2: Configure Your Profile'),
      p('Before inviting others, set up your profile:'),
      bulletList([
        'Full name & display name',
        'Profile photo (drag & drop or Gravatar)',
        'Job title & department',
        'Timezone — critical for notification scheduling',
        'Pronouns (optional, visible on hover)',
      ]),
      h2('Step 3: Create Initial Channels'),
      p('Start with a channel structure that scales:'),
      table(
        ['Channel', 'Purpose', 'Privacy', 'Suggested Members'],
        [
          ['#general', 'Company-wide announcements', 'Public', 'Everyone'],
          ['#random', 'Non-work chat, watercooler', 'Public', 'Everyone'],
          ['#team-engineering', 'Engineering discussions', 'Private', 'Engineers'],
          ['#team-design', 'Design reviews & feedback', 'Private', 'Designers'],
          ['#team-sales', 'Deal updates, pipeline talk', 'Private', 'Sales'],
          ['#incidents', 'Production alerts & war rooms', 'Public', 'Engineering + Ops'],
          ['#feedback', 'Product feedback from anyone', 'Public', 'Everyone'],
        ]
      ),
      h3('Channel Naming Conventions'),
      codeBlock(`Recommended prefixes:
#team-<function>       — Department channels (private)
#proj-<name>          — Project channels (archive when done)
#rfc-<topic>          — Request for comments (public)
#announce-<scope>     — Read-only announcements
#social-<interest>    — Interest groups (public)`),
      h2('Step 4: Invite Your Team'),
      p('Send invites via email or generate a magic link:'),
      bulletList([
        'Settings > Members > Invite People',
        'Bulk import from CSV (name, email, role)',
        'SSO enforcement (SAML/OIDC) on Professional+',
        'Guest accounts for contractors (limited channel access)',
      ]),
      callout('info', 'Just-in-Time Provisioning', 'With SSO enabled, users are auto-provisioned on first login. No manual invites needed.'),
      h2('Step 5: Notification Preferences'),
      p('Bro defaults to smart notifications — you\'ll only be pinged for:'),
      bulletList([
        '@mentions of your username',
        'Direct messages',
        'Threads you\'re following',
        'Keywords you\'ve configured (Settings > Notifications > Keywords)',
      ]),
      h3('Custom Keyword Alerts'),
      codeBlock(`Examples:
"deploy"           — All deployment mentions
"incident"         — Production issues
"@yourname"        — Your name variations
"project-alpha"    — Specific project code name`),
      h2('Next Steps'),
      bulletList([
        link('Channels & Threads', '/articles/channels-threads-direct-messages') + ' — Master organized conversations',
        link('Direct Messages', '/articles/channels-threads-direct-messages#direct-messages') + ' — Private & group DMs',
        link('Integrations & Bots', '/articles/bro-integrations') + ' — Connect GitHub, Jira, Linear, and more',
      ]),
    ]),
    keywords: ['getting started', 'workspace', 'setup', 'onboarding', 'channels', 'invitations', 'notifications'],
  },
  {
    id: 'bro-art-2',
    title: 'Channels, Threads & Direct Messages',
    slug: 'channels-threads-direct-messages',
    summary: 'Master Bro\'s conversation model: public/private channels, threaded replies, and direct/group messaging.',
    productId: broProduct.id,
    categoryId: 'bro-cat-2',
    status: 'published' as const,
    isFeatured: true,
    readingTime: 12,
    seoTitle: 'Bro Channels & Threads - Organized Team Communication',
    seoDescription: 'Learn to use Bro channels, threads, and direct messages for focused, organized team communication.',
    publishedAt: new Date('2024-01-25'),
    contentJson: createArticleContent([
      h2('The Bro Conversation Model'),
      p('Bro uses a three-layer hierarchy: Workspace → Channels → Threads. This keeps discussions focused and discoverable.'),
      h2('Channels'),
      h3('Public Channels'),
      bulletList([
        'Visible to all workspace members',
        'Anyone can join (click channel → Join)',
        'Searchable — history available to new joiners',
        'Use for: announcements, cross-functional topics, communities',
      ]),
      h3('Private Channels'),
      bulletList([
        'Invite-only — not listed in channel browser',
        'Members added by existing members or admins',
        'History visible only to current members',
        'Use for: team discussions, sensitive projects, leadership',
      ]),
      h3('Shared Channels (Bro Connect)'),
      bulletList([
        'Connect with external organizations',
        'Both sides see messages in their own workspace',
        'Great for vendor/client collaboration',
        'Available on Professional+ plans',
      ]),
      h2('Threads: Keep Conversations Focused'),
      p('Every message in a channel can become a thread. Threads:'),
      bulletList([
        'Stay attached to the parent message',
        'Collapse by default — click to expand',
        'Have their own unread state',
        'Can be followed/unfollowed independently',
        'Support @mentions that notify only thread participants',
      ]),
      h3('When to Start a Thread'),
      table(
        ['Scenario', 'Channel Message', 'Thread Reply'],
        [
          ['Quick yes/no', '✅', '❌'],
          ['Detailed discussion', '❌', '✅'],
          ['Decision needed', '❌', '✅ (with poll)'],
          ['Code review', '❌', '✅'],
          ['Announcement', '✅', '❌ (reactions only)'],
          ['Question to author', '❌', '✅'],
        ]
      ),
      h3('Thread Best Practices'),
      codeBlock(`✅ DO:
- Start thread for any discussion > 2 replies
- Use descriptive first reply: "Thread: Design review for new dashboard"
- Mark resolved with ✅ reaction when done
- Follow threads you care about (bell icon)

❌ DON'T:
- Reply in channel when thread exists
- Create multiple threads on same parent
- Use threads for urgent/real-time chat (use DMs)`),
      h2('Direct Messages'),
      h3('1:1 DMs'),
      bulletList([
        'Private between two people',
        'Searchable by you only',
        'Can\'t add third person — create Group DM instead',
        'End-to-end encryption optional (Settings > Privacy)',
      ]),
      h3('Group DMs'),
      bulletList([
        'Up to 9 people (10 including you)',
        'Anyone in group can add/remove members',
        'Renameable — defaults to member names',
        'Convert to private channel if > 9 people needed',
      ]),
      h2('Keyboard Shortcuts'),
      codeBlock(`Navigation:
Cmd/Ctrl + K        — Quick switcher (channels, DMs, people)
Cmd/Ctrl + Shift + K — Unreads only
Cmd/Ctrl + Shift + T — Threads view
Cmd/Ctrl + 1-9      — Jump to favorite channels

Messaging:
↑ (in empty input)   — Edit last message
Shift + Enter        — New line
Cmd/Ctrl + Enter     — Send
Cmd/Ctrl + /         — Slash commands`),
      callout('tip', 'Mark as Unread', 'Right-click any channel/DM → "Mark as Unread" to revisit later. Shows in Unreads view (Cmd/Ctrl+Shift+K).'),
    ]),
    keywords: ['channels', 'threads', 'direct messages', 'dm', 'group dm', 'private channels', 'shared channels', 'bro connect'],
  },
  {
    id: 'bro-art-3',
    title: 'Bro Integrations & Bots',
    slug: 'bro-integrations',
    summary: 'Connect Bro with GitHub, Jira, Linear, Datadog, PagerDuty, and build custom bots with the Bro API.',
    productId: broProduct.id,
    categoryId: 'bro-cat-4',
    status: 'published' as const,
    isFeatured: false,
    readingTime: 14,
    seoTitle: 'Bro Integrations - GitHub, Jira, Linear, Datadog & Custom Bots',
    seoDescription: 'Integrate Bro with your dev tools. GitHub, Jira, Linear, Datadog, PagerDuty, and custom bot development guide.',
    publishedAt: new Date('2024-02-05'),
    contentJson: createArticleContent([
      h2('Integration Marketplace'),
      p('Browse 100+ pre-built integrations in Settings > Integrations > Browse. Categories:'),
      bulletList([
        'Code & Repositories (GitHub, GitLab, Bitbucket)',
        'Project Management (Jira, Linear, Asana, ClickUp)',
        'CI/CD (GitHub Actions, GitLab CI, CircleCI, Buildkite)',
        'Monitoring (Datadog, New Relic, Grafana, Sentry)',
        'Incident Response (PagerDuty, Opsgenie, Incident.io)',
        'Design (Figma, FigJam, Abstract)',
        'Productivity (Notion, Google Drive, Miro, Loom)',
      ]),
      h2('Key Integration Deep Dives'),
      h3('GitHub'),
      bulletList([
        'Repository activity → channel (PRs, issues, releases, workflows)',
        'Configure per-repo: which events, which channel, branch filters',
        '/github slash command — search repos, create issues, view PRs',
        'Code owners auto-mentioned on PR reviews',
        'Dependabot alerts as threaded discussions',
      ]),
      h3('Jira / Linear'),
      bulletList([
        'Two-way sync: Bro threads ↔ Jira comments / Linear discussions',
        'Create issues from messages (hover → "Create Issue")',
        'Issue previews expand in-channel with status, assignee, priority',
        'Transition issues via buttons in message (Done, In Progress, etc.)',
        'Sprint summaries posted to channel on cadence',
      ]),
      h3('Monitoring & Alerting'),
      bulletList([
        'Datadog: Monitor alerts → #incidents with runbook links',
        'PagerDuty: On-call handoffs, escalation policies visible in-thread',
        'Sentry: Error grouping, assign to team, create Linear issue from thread',
        'Grafana: Annotation links back to dashboards',
      ]),
      h2('Building Custom Bots'),
      p('Bro\'s Bot API lets you create interactive assistants. Bots can:'),
      bulletList([
        'Respond to slash commands (/deploy, /ticket, /status)',
        'Post interactive messages (buttons, selects, modals)',
        'Subscribe to channel events (message, reaction, member_join)',
        'Use OAuth for per-user permissions',
        'Deploy as serverless functions (Vercel, Cloudflare Workers, AWS Lambda)',
      ]),
      h3('Bot Quickstart (Node.js)'),
      codeBlock(`# 1. Create bot in Settings > Integrations > Custom Bots
# 2. Copy Bot Token (xoxb-...) and Signing Secret

# 3. Install SDK
npm install @bro/bot-sdk

# 4. Basic bot (bot.js)
import { BroBot } from '@bro/bot-sdk';

const bot = new BroBot({
  token: process.env.BRO_BOT_TOKEN,
  signingSecret: process.env.BRO_SIGNING_SECRET,
});

bot.command('/deploy', async ({ payload, respond }) => {
  const env = payload.text || 'staging';
  await respond({ text: \`🚀 Deploying to \${env}...\` });
  // Trigger your CI/CD here
  await respond({ text: \`✅ Deployed to \${env}\` });
});

bot.event('message', async ({ event }) => {
  if (event.text.includes('urgent')) {
    await bot.client.chat.postMessage({
      channel: event.channel,
      text: '🚨 Urgent keyword detected — paging on-call',
      blocks: [{ type: 'section', text: { type: 'mrkdwn', text: '...' } }],
    });
  }
});

bot.start();`),
      h3('Interactive Components'),
      codeBlock(`// Modal form for ticket creation
bot.command('/ticket', async ({ payload, respond }) => {
  await bot.client.views.open({
    trigger_id: payload.trigger_id,
    view: {
      type: 'modal',
      callback_id: 'create_ticket',
      title: { type: 'plain_text', text: 'Create Ticket' },
      blocks: [
        { type: 'input', block_id: 'title', element: { type: 'plain_text_input', action_id: 'value' }, label: { type: 'plain_text', text: 'Title' } },
        { type: 'input', block_id: 'desc', element: { type: 'plain_text_input', action_id: 'value', multiline: true }, label: { type: 'plain_text', text: 'Description' } },
        { type: 'input', block_id: 'priority', element: { type: 'static_select', action_id: 'value', options: [
          { text: { type: 'plain_text', text: 'Low' }, value: 'low' },
          { text: { type: 'plain_text', text: 'Normal' }, value: 'normal' },
          { text: { type: 'plain_text', text: 'High' }, value: 'high' },
        ]}, label: { type: 'plain_text', text: 'Priority' } },
      ],
      submit: { type: 'plain_text', text: 'Submit' },
    },
  });
});

bot.view('create_ticket', async ({ view, respond }) => {
  const values = view.state.values;
  // Create ticket in your system
  await respond({ response_action: 'clear' });
});`),
      h2('Webhooks for Custom Integrations'),
      p('Simpler than bots — just receive HTTP POSTs on events:'),
      bulletList([
        'Configure in Settings > Integrations > Outgoing Webhooks',
        'Filter by channel, event type, keyword',
        'Payload includes message, user, channel, timestamp',
        'Respond within 3s to post reply in-thread (optional)',
        'Retry: 3 attempts with exponential backoff',
      ]),
      callout('warning', 'Security', 'Always verify the X-Bro-Signature header using your Signing Secret. Reject requests older than 5 minutes (timestamp in payload).'),
    ]),
    keywords: ['integrations', 'github', 'jira', 'linear', 'datadog', 'pagerduty', 'bots', 'api', 'webhooks', 'slash commands', 'modals'],
  },

  // OMIX WEBSITES ARTICLES
  {
    id: 'web-art-1',
    title: 'Getting Started with OMIX Websites',
    slug: 'getting-started-with-omix-websites',
    summary: 'Create your first professional website in minutes. Choose a template, customize content, connect a domain, and publish.',
    productId: websitesProduct.id,
    categoryId: 'web-cat-1',
    status: 'published' as const,
    isFeatured: true,
    readingTime: 10,
    seoTitle: 'Getting Started with OMIX Websites - Build Your First Site',
    seoDescription: 'Create a professional website in minutes with OMIX Websites. Templates, drag-and-drop editor, custom domains.',
    publishedAt: new Date('2024-01-22'),
    contentJson: createArticleContent([
      h2('Welcome to OMIX Websites'),
      p('Build beautiful, performant websites without code. Our visual editor, professional templates, and global CDN make it easy to launch in minutes.'),
      h2('Step 1: Sign Up & Choose a Plan'),
      p('Visit ', link('websites.omixsystems.store', 'https://websites.omixsystems.store'), ' and create an account. All plans include a 14-day trial.'),
      table(
        ['Feature', 'Personal', 'Professional', 'Business'],
        [
          ['Price/month', '$12', '$29', '$79'],
          ['Sites', '1', '5', 'Unlimited'],
          ['Pages per site', '10', '100', 'Unlimited'],
          ['Custom domain', '✅', '✅', '✅'],
          ['CDN bandwidth', '10 GB', '100 GB', 'Unlimited'],
          ['Form submissions', '100/mo', '1,000/mo', 'Unlimited'],
          ['Team members', '1', '3', '10'],
          ['Password protection', '❌', '✅', '✅'],
          ['Custom code injection', '❌', '✅', '✅'],
        ]
      ),
      h2('Step 2: Pick a Template'),
      p('Browse 50+ professionally designed templates categorized by use case:'),
      bulletList([
        'Business — Agency, Consulting, SaaS, Local Business',
        'Portfolio — Designer, Developer, Photographer, Creative',
        'E-commerce — Product showcase, Digital downloads, Services',
        'Blog — Personal, Magazine, Newsletter, Documentation',
        'Landing Page — Waitlist, Product launch, Event, Webinar',
      ]),
      callout('tip', 'Start Blank', 'Prefer full control? Choose "Blank Canvas" — a minimal starter with just a header, footer, and responsive grid.'),
      h2('Step 3: Customize with the Visual Editor'),
      h3('Layout System'),
      p('Drag sections (Hero, Features, Testimonials, Pricing, FAQ, Contact) onto the canvas. Each section uses a responsive 12-column grid.'),
      h3('Design Tokens'),
      p('Global styles update everywhere instantly:'),
      bulletList([
        'Colors — Primary, Secondary, Accent, Semantic (success/warning/error)',
        'Typography — Heading font, Body font, Scale (fluid clamp)',
        'Spacing — Base unit (4px), Section padding, Container max-width',
        'Border radius — None, Subtle, Rounded, Pill',
        'Shadows — Elevation 1-5 for depth hierarchy',
      ]),
      h3('Component Library'),
      bulletList([
        'Buttons — Primary, Secondary, Ghost, Link, Icon variants',
        'Forms — Input, Textarea, Select, Checkbox, Radio, File upload',
        'Navigation — Navbar, Sidebar, Breadcrumbs, Pagination',
        'Data — Tables, Cards, Lists, Accordions, Tabs',
        'Media — Image, Video, Gallery, Carousel, Lightbox',
        'Feedback — Alert, Toast, Modal, Tooltip, Skeleton',
      ]),
      h2('Step 4: Add Content'),
      h3('Pages'),
      p('Create pages with clean URLs: ', code('/about'), ', ', code('/services/web-design'), ', ', code('/blog/getting-started'), '.'),
      h3('Blog & CMS'),
      bulletList([
        'Rich text editor (TipTap) with blocks: headings, images, code, callouts, tables',
        'Categories & tags for organization',
        'SEO fields per post (title, description, OG image)',
        'RSS feed auto-generated at ', code('/blog/rss.xml'),
        'Scheduled publishing & drafts',
      ]),
      h3('Dynamic Content (Business Plan)'),
      p('Connect to external data sources: Airtable, Notion, Contentful, Sanity, or REST/GraphQL APIs.'),
      h2('Step 5: Connect Your Domain'),
      p('In Settings > Domains:'),
      orderedList([
        'Click "Add Domain" → enter your domain (e.g., www.yoursite.com)',
        'Choose: Root domain (yoursite.com) or Subdomain (www.yoursite.com)',
        'Copy the provided CNAME/A records to your DNS provider',
        'Click "Verify" — SSL provisioned automatically via Let\'s Encrypt',
        'Enable "Force HTTPS" and "WWW redirect" as needed',
      ]),
      callout('info', 'DNS Propagation', 'Usually 5-30 minutes. Up to 48 hours for some registrars. Check status in the Domains panel.'),
      h2('Step 6: Publish'),
      p('Click "Publish" in the top bar. Your site is live on the global CDN (35+ edge locations) with:', link('WebP/AVIF auto-conversion', 'https://omixsystems.store/docs/images'), ', ', link('brotli compression', 'https://omixsystems.store/docs/performance'), ', and ', link('HTTP/3', 'https://omixsystems.store/docs/network'), '.'),
      h2('Next Steps'),
      bulletList([
        link('Templates & Design Customization', '/articles/templates-design-customization') + ' — Deep dive into theming',
        link('Content Management', '/articles/content-management') + ' — Blog, CMS, dynamic data',
        link('Deployment & Hosting', '/articles/deployment-hosting-omix-websites') + ' — CDN, performance, analytics',
      ]),
    ]),
    keywords: ['getting started', 'templates', 'visual editor', 'custom domain', 'publish', 'cdn', 'ssl'],
  },
  {
    id: 'web-art-2',
    title: 'Templates & Design Customization',
    slug: 'templates-design-customization',
    summary: 'Master the OMIX Websites design system: global tokens, component variants, responsive layouts, and custom CSS.',
    productId: websitesProduct.id,
    categoryId: 'web-cat-2',
    status: 'published' as const,
    isFeatured: false,
    readingTime: 15,
    seoTitle: 'OMIX Websites Design System - Tokens, Components & Custom CSS',
    seoDescription: 'Customize every aspect of your OMIX Website. Design tokens, component variants, responsive layouts, and custom CSS injection.',
    publishedAt: new Date('2024-02-08'),
    contentJson: createArticleContent([
      h2('Design System Architecture'),
      p('OMIX Websites uses a token-based design system. Changes to tokens propagate instantly across all pages and components.'),
      h2('Design Tokens'),
      h3('Color Tokens'),
      table(
        ['Token', 'Purpose', 'Default', 'Dark Mode'],
        [
          ['--color-primary', 'Brand primary actions', '#2563EB', '#3B82F6'],
          ['--color-primary-hover', 'Primary hover state', '#1D4ED8', '#60A5FA'],
          ['--color-secondary', 'Secondary actions', '#64748B', '#94A3B8'],
          ['--color-accent', 'Highlights, links', '#0891B2', '#22D3EE'],
          ['--color-success', 'Positive states', '#059669', '#34D399'],
          ['--color-warning', 'Caution states', '#D97706', '#FBBF24'],
          ['--color-error', 'Destructive actions', '#DC2626', '#EF4444'],
          ['--color-bg', 'Page background', '#FFFFFF', '#0B1020'],
          ['--color-bg-elevated', 'Cards, modals', '#F8FAFC', '#111827'],
          ['--color-text', 'Primary text', '#0B1020', '#F1F5F9'],
          ['--color-text-muted', 'Secondary text', '#64748B', '#94A3B8'],
          ['--color-border', 'Dividers, inputs', '#E2E8F0', '#1E293B'],
        ]
      ),
      h3('Typography Tokens'),
      table(
        ['Token', 'Default', 'Description'],
        [
          ['--font-sans', 'Geist, system-ui', 'UI text, body copy'],
          ['--font-serif', 'Newsreader, Georgia', 'Headlines, editorial'],
          ['--font-mono', 'JetBrains Mono, monospace', 'Code, technical'],
          ['--text-scale', '1.2 (major third)', 'Fluid type scale ratio'],
          ['--text-base', 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)', 'Responsive base size'],
        ]
      ),
      h3('Spacing & Layout Tokens'),
      table(
        ['Token', 'Value', 'Usage'],
        [
          ['--space-unit', '4px', 'Base spacing unit'],
          ['--space-xs', '4px', 'Tight gaps'],
          ['--space-sm', '8px', 'Component padding'],
          ['--space-md', '16px', 'Default gap'],
          ['--space-lg', '24px', 'Section inner padding'],
          ['--space-xl', '48px', 'Section vertical rhythm'],
          ['--space-2xl', '96px', 'Hero/major section spacing'],
          ['--container-max', '1200px', 'Content max-width'],
          ['--container-narrow', '720px', 'Reading width'],
        ]
      ),
      h2('Component Variants'),
      p('Every component accepts variant props. Example — Button:'),
      codeBlock(`<Button variant="primary" size="lg" icon="arrow-right">
  Get Started
</Button>

<!-- Variants: primary | secondary | ghost | link | destructive -->
<!-- Sizes: sm | md | lg | xl -->
<!-- Icons: any Lucide icon name -->`),
      h2('Responsive Layout'),
      h3('Breakpoints'),
      table(
        ['Name', 'Width', 'Token'],
        [
          ['xs', '< 480px', '--bp-xs: 480px'],
          ['sm', '480px - 767px', '--bp-sm: 768px'],
          ['md', '768px - 1023px', '--bp-md: 1024px'],
          ['lg', '1024px - 1439px', '--bp-lg: 1440px'],
          ['xl', '≥ 1440px', '--bp-xl: 1920px'],
        ]
      ),
      h3('Fluid Typography'),
      p('All text uses ', code('clamp()'), ' for smooth scaling. No media queries needed for text.'),
      codeBlock(`/* Example: Heading 1 */
h1 {
  font-size: clamp(2.5rem, 2rem + 3vw, 4.5rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

/* Your custom CSS can override tokens */
:root {
  --color-primary: #7C3AED;  /* Purple brand */
  --font-sans: "Inter", system-ui;
  --space-unit: 6px;         /* Larger base spacing */
}`),
      h2('Custom CSS Injection (Professional+)'),
      p('Add global CSS in Settings > Advanced > Custom CSS. Use CSS variables for consistency:'),
      codeBlock(`/* Custom animations */
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.reveal {
  animation: fade-in-up 0.6s var(--ease-out) forwards;
  opacity: 0;
}

.reveal:nth-child(1) { animation-delay: 0ms; }
.reveal:nth-child(2) { animation-delay: 100ms; }
.reveal:nth-child(3) { animation-delay: 200ms; }

/* Custom focus styles */
*:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .no-print { display: none !important; }
  a::after { content: " (" attr(href) ")"; font-size: 0.8em; }
}`),
      h2('Template Customization'),
      h3('Section Library'),
      p('50+ pre-built sections. Each is a composition of design tokens + components:'),
      bulletList([
        'Hero — 12 variants (centered, split, video, parallax, carousel)',
        'Features — Grid, Cards, Tabs, Accordion, Comparison table',
        'Social Proof — Testimonials carousel, Logo cloud, Case studies',
        'Pricing — Tables, Toggle (monthly/annual), Feature matrix',
        'CTA — Banner, Card, Modal trigger, Sticky bar',
        'Footer — Minimal, Newsletter, Multi-column, Legal links',
      ]),
      h3('Saving Custom Templates'),
      p('Create a page layout → Click "Save as Template" → Name it → Available in "My Templates" for new pages/sites.'),
      callout('tip', 'Design Consistency', 'Stick to design tokens. Custom CSS should extend, not override, the token system. This ensures dark mode, responsiveness, and future updates work automatically.'),
    ]),
    keywords: ['design system', 'tokens', 'custom css', 'responsive', 'typography', 'colors', 'components', 'templates'],
  },
  {
    id: 'web-art-3',
    title: 'Deployment, Hosting & Performance',
    slug: 'deployment-hosting-omix-websites',
    summary: 'Global CDN, edge functions, preview deployments, analytics, and performance optimization for OMIX Websites.',
    productId: websitesProduct.id,
    categoryId: 'web-cat-4',
    status: 'published' as const,
    isFeatured: true,
    readingTime: 12,
    seoTitle: 'OMIX Websites Deployment - CDN, Edge Functions & Performance',
    seoDescription: 'Deploy globally with OMIX Websites. Edge CDN, preview deployments, analytics, Core Web Vitals optimization.',
    publishedAt: new Date('2024-02-15'),
    contentJson: createArticleContent([
      h2('Global Edge Network'),
      p('Every OMIX Website deploys to 35+ edge locations across 6 continents. Visitors are automatically routed to the nearest PoP.'),
      h3('CDN Features'),
      bulletList([
        'Automatic WebP/AVIF conversion (quality 85, configurable)',
        'Brotli + Gzip compression (brotli preferred)',
        'HTTP/3 (QUIC) enabled by default',
        'Edge caching with ', code('Cache-Control'), ' headers you control',
        'Instant cache purge on publish (≤ 2 seconds globally)',
        'DDoS protection & WAF included',
      ]),
      h2('Deployment Workflow'),
      h3('Preview Deployments'),
      p('Every git push (or manual save in editor) creates a unique preview URL:'),
      codeBlock(`https://preview-abc123.yoursite.omixwebsites.com
https://pr-42.yoursite.omixwebsites.com  # GitHub PR integration`),
      bulletList([
        'Password protection optional (Settings > Previews)',
        'Expire after 30 days of inactivity',
        'Share with stakeholders — no login required',
        'Visual diff vs. production (Business plan)',
      ]),
      h3('Production Deployments'),
      orderedList([
        'Click "Publish" in editor or merge to main branch',
        'Build runs: TypeScript check → Optimize assets → Generate static HTML',
        'Deploy to edge — typically 30-60 seconds',
        'Smoke tests run automatically (HTTP 200, critical paths)',
        'Rollback: One-click to any previous deployment',
      ]),
      h2('Edge Functions (Business Plan)'),
      p('Run code at the edge for personalization, A/B testing, auth, and more:'),
      codeBlock(`// edge-functions/auth.ts
export default async function(request) {
  const cookie = request.headers.get('cookie');
  const session = await verifySession(cookie);
  
  if (!session && request.url.pathname.startsWith('/dashboard')) {
    return Response.redirect(new URL('/login', request.url));
  }
  
  // Inject user into headers for origin
  const headers = new Headers(request.headers);
  headers.set('x-user-id', session?.id || 'anonymous');
  
  return fetch(request, { headers });
}

// Configure in omix.config.js
export default {
  edgeFunctions: [
    { pattern: '/dashboard/*', function: 'auth' },
    { pattern: '/api/*', function: 'api-proxy' },
  ],
};`),
      h2('Performance Optimization'),
      h3('Core Web Vitals Targets'),
      table(
        ['Metric', 'Target', 'OMIX Default'],
        [
          ['LCP (Largest Contentful Paint)', '≤ 2.5s', '~1.2s'],
          ['INP (Interaction to Next Paint)', '≤ 200ms', '~45ms'],
          ['CLS (Cumulative Layout Shift)', '≤ 0.1', '~0.02'],
          ['TTFB (Time to First Byte)', '≤ 800ms', '~120ms (edge)'],
          ['FCP (First Contentful Paint)', '≤ 1.8s', '~0.9s'],
        ]
      ),
      h3('Automatic Optimizations'),
      bulletList([
        'Critical CSS inlined, non-critical deferred',
        'Fonts: ', code('preload'), ' + ', code('font-display: swap'), ' + subsetting',
        'Images: ', code('loading="lazy"'), ' + ', code('srcset'), ' + ', code('sizes'), ' auto-generated',
        'JS: Code-split by route, tree-shaken, minified (esbuild)',
        'Third-party scripts: Delayed until interaction (Partytown)',
      ]),
      h3('Performance Budget (Settings > Performance)'),
      codeBlock(`# Set budgets (build fails if exceeded)
budgets:
  total-js: 170kb      # gzipped
  total-css: 50kb
  images: 500kb
  fonts: 100kb
  third-party: 50kb`),
      h2('Analytics & Observability'),
      h3('Built-in Analytics (Privacy-First)'),
      bulletList([
        'No cookies, no personal data — GDPR/CCPA compliant by default',
        'Page views, unique visitors, referrers, device/geo aggregates',
        'Core Web Vitals (field data from real users)',
        'Funnel analysis: entry → key actions → conversion',
        'Export to CSV or webhook to your warehouse',
      ]),
      h3('Integration with External Tools'),
      bulletList([
        'Google Analytics 4 (Measurement Protocol, server-side)',
        'Plausible, Fathom, Umami — one-click connect',
        'Custom events: ', code('window.omix.track("signup", { plan: "pro" })'),
        'Web Vitals webhook → Datadog, Grafana, Honeycomb',
      ]),
      h2('Custom Domains & SSL'),
      bulletList([
        'Unlimited custom domains on all paid plans',
        'Automatic Let\'s Encrypt SSL (renewed 30 days before expiry)',
        'Custom SSL upload supported (Business plan)',
        'HSTS, CSP, Permissions-Policy headers configurable',
        'IPv6 ready',
      ]),
      callout('tip', 'Cache Invalidation', 'Use ', code('x-omix-purge: true'), ' header in webhook calls to instantly purge specific paths. Or use the Dashboard > Cache > Purge UI.'),
    ]),
    keywords: ['deployment', 'hosting', 'cdn', 'edge functions', 'performance', 'core web vitals', 'analytics', 'ssl', 'preview deployments'],
  },
];

async function seed() {
  console.log('🌱 Starting database seed...');

  // Clean existing data (optional - comment out for production)
  console.log('🧹 Cleaning existing data...');
  await db.delete(articleKeywords);
  await db.delete(articles);
  await db.delete(categories);
  await db.delete(products);

  // Insert products
  console.log('📦 Inserting products...');
  for (const product of allProducts) {
    await db.insert(products).values(product);
    console.log(`  ✅ ${product.name}`);
  }

  // Insert categories
  console.log('📁 Inserting categories...');
  for (const category of allCategories) {
    await db.insert(categories).values(category);
    console.log(`  ✅ ${category.name} (${category.productId})`);
  }

  // Insert articles
  console.log('📝 Inserting articles...');
  for (const article of articlesData) {
    const { keywords, contentJson, ...articleData } = article;
    await db.insert(articles).values({
      ...articleData,
      contentJson,
    });
    
    // Insert keywords
    for (const keyword of keywords) {
      await db.insert(articleKeywords).values({
        articleId: article.id,
        keyword,
      });
    }
    console.log(`  ✅ ${article.title}`);
  }

  console.log('🎉 Seed completed successfully!');
  console.log(`   Products: ${allProducts.length}`);
  console.log(`   Categories: ${allCategories.length}`);
  console.log(`   Articles: ${articlesData.length}`);
}

seed().catch(console.error).finally(() => process.exit());