const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  const pages = [
    { name: 'Homepage', url: '/', check: 'h1#hero-heading' },
    { name: 'Products', url: '/products', check: 'h1' },
    { name: 'Categories', url: '/categories', check: 'h1' },
    { name: 'Articles', url: '/articles', check: 'h1' },
    { name: 'Article Detail', url: '/articles/getting-started-with-aide', check: 'h1' },
    { name: 'Search', url: '/search?q=test', check: 'input[type="search"]' },
    { name: 'Contact', url: '/contact', check: 'form' },
  ];
  
  console.log('=== CURRENT STATE ===\n');
  
  for (const p of pages) {
    await page.goto(`https://omix-help.vercel.app${p.url}`, { waitUntil: 'domcontentloaded', timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);
    const found = await page.locator(p.check).count() > 0;
    console.log(`${found ? '✅' : '❌'} ${p.name}`);
  }
  
  // Article content depth
  await page.goto('https://omix-help.vercel.app/articles/getting-started-with-aide', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const proseLen = await page.evaluate(() => document.querySelector('.prose-custom')?.innerText?.length || 0);
  const h2h3Count = await page.locator('h2, h3').count();
  console.log(`\nArticle content: ${proseLen} chars, ${h2h3Count} subheadings`);
  
  // Check enterprise features
  console.log('\n--- MISSING ENTERPRISE FEATURES ---');
  const missing = [];
  
  const has = async (selector) => await page.locator(selector).count() > 0;
  
  if (!await has('[class*="toc"], [class*="outline"], aside nav')) missing.push('Table of contents');
  if (!await has('button[aria-label*="helpful" i], [class*="feedback"], [class*="reaction"]')) missing.push('Article feedback');
  if (!await has('[class*="updated-by"], [class*="author"]')) missing.push('Author/updater info');
  if (!await has('[class*="prev"], [class*="next"], a[rel="prev"], a[rel="next"]')) missing.push('Prev/Next article nav');
  if (!await has('aside')) missing.push('Sidebar on articles');
  if (!await has('pre code, [class*="code-block"]')) missing.push('Syntax code blocks');
  if (!await has('[class*="callout"], [class*="alert"], [class*="note"]')) missing.push('Callouts/alerts');
  if (!await has('[class*="version"], [class*="last-updated"]')) missing.push('Last updated date');
  if (!await has('[class*="reading-time"]')) missing.push('Reading time display');
  if (!await has('header input[type="search"], header button[aria-label*="search" i]')) missing.push('Search in header');
  
  missing.forEach(m => console.log(`❌ ${m}`));
  
  await browser.close();
})();
