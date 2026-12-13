const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  // Quick check of key features
  console.log('=== QUICK FEATURE AUDIT ===\n');
  
  const features = {
    'Homepage hero': 'h1#hero-heading',
    'Products listing': 'products/h1',
    'Categories listing': 'categories/h1',
    'Articles listing': 'articles/h1',
    'Article detail': 'articles/getting-started/h1',
    'Search page': 'search/h1',
    'Contact form': 'contact/form',
  };
  
  for (const [name, selector] of Object.entries(features)) {
    const [path, sel] = selector.split('/');
    await page.goto(`https://omix-help.vercel.app/${path}`, { waitUntil: 'domcontentloaded', timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);
    const found = await page.locator(sel).count() > 0;
    console.log(`${found ? '✅' : '❌'} ${name}`);
  }
  
  // Check article content depth
  await page.goto('https://omix-help.vercel.app/articles/getting-started-with-aide', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const proseLen = await page.evaluate(() => document.querySelector('.prose-custom')?.innerText?.length || 0);
  const h2h3Count = await page.locator('h2, h3').count();
  console.log(`\nArticle content: ${proseLen} chars, ${h2h3Count} subheadings`);
  
  // Check for missing enterprise features
  console.log('\n--- MISSING ENTERPRISE FEATURES ---');
  const missing = [];
  
  const has = async (selector) => await page.locator(selector).count() > 0;
  
  // Table of contents on articles
  if (!await has('[class*="toc"], [class*="outline"], aside nav')) {
    missing.push('Table of contents on article pages');
  }
  
  // Feedback
  if (!await has('button[aria-label*="helpful" i], [class*="feedback"], [class*="reaction"]')) {
    missing.push('Article feedback (Was this helpful?)');
  }
  
  // Last updated by
  if (!await has('[class*="updated-by"], [class*="author"]')) {
    missing.push('Article author/updater');
  }
  
  // Next/Prev article navigation
  if (!await has('[class*="prev"], [class*="next"], a[rel="prev"], a[rel="next"]')) {
    missing.push('Previous/Next article navigation');
  }
  
  // Sidebar on articles
  if (!await has('aside')) {
    missing.push('Sidebar navigation on article pages');
  }
  
  // Code blocks
  if (!await has('pre code, [class*="code-block"]')) {
    missing.push('Syntax-highlighted code blocks');
  }
  
  missing.forEach(m => console.log(`❌ ${m}`));
  
  await browser.close();
})();
