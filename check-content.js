const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  console.log('=== CONTENT AUDIT ===\n');
  
  // Homepage
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const heroText = await page.locator('h1#hero-heading').textContent();
  console.log('Homepage hero:', heroText);
  
  // Products page
  await page.goto('https://omix-help.vercel.app/products', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const productCards = await page.locator('.card-shell').count();
  console.log('\nProducts page:');
  console.log(`  Card count: ${productCards}`);
  for (let i = 0; i < productCards; i++) {
    const card = page.locator('.card-shell').nth(i);
    const name = await card.locator('h3').textContent();
    const desc = await card.locator('p').first().textContent();
    console.log(`  - ${name}: ${desc?.substring(0, 80)}...`);
  }
  
  // Product detail pages
  console.log('\nProduct detail pages:');
  const productSlugs = ['aide', 'bro', 'omix-websites'];
  for (const slug of productSlugs) {
    await page.goto(`https://omix-help.vercel.app/products/${slug}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    const bodyText = await page.locator('body').innerText();
    const hasContent = !bodyText.includes('404') && bodyText.length > 500;
    console.log(`  /products/${slug}: ${hasContent ? '✅ Has content' : '❌ Empty/404'} (${bodyText.length} chars)`);
    if (hasContent) {
      const headings = await page.locator('h1, h2').allTextContents();
      console.log(`    Headings: ${headings.slice(0, 5).join(', ')}`);
    }
  }
  
  // Categories page
  await page.goto('https://omix-help.vercel.app/categories', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const catCards = await page.locator('.card-shell').count();
  console.log(`\nCategories page: ${catCards} cards`);
  
  // Category detail pages
  console.log('\nCategory detail pages:');
  const catSlugs = ['getting-started-aide', 'account-security-aide', 'billing-aide', 'getting-started-bro', 'channels-messaging-bro', 'integrations-bro', 'getting-started-omix-websites', 'design-customization-omix-websites', 'deployment-hosting-omix-websites'];
  for (const slug of catSlugs) {
    await page.goto(`https://omix-help.vercel.app/categories/${slug}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    const bodyText = await page.locator('body').innerText();
    const hasContent = !bodyText.includes('404') && bodyText.length > 500;
    console.log(`  /categories/${slug}: ${hasContent ? '✅' : '❌'} (${bodyText.length} chars)`);
  }
  
  // Articles page
  await page.goto('https://omix-help.vercel.app/articles', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const articleCards = await page.locator('.card-shell').count();
  console.log(`\nArticles page: ${articleCards} cards`);
  
  // Article detail - check content depth
  console.log('\nArticle content depth:');
  const articleSlugs = ['getting-started-with-aide', 'getting-started-with-bro', 'getting-started-with-omix-websites'];
  for (const slug of articleSlugs) {
    await page.goto(`https://omix-help.vercel.app/articles/${slug}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    const bodyText = await page.locator('body').innerText();
    const proseContent = await page.locator('.prose-custom').innerText();
    const headings = await page.locator('h1, h2, h3').allTextContents();
    console.log(`  ${slug}: ${proseContent.length} chars prose, ${headings.length} headings`);
    console.log(`    Headings: ${headings.slice(0, 8).join(' > ')}`);
  }
  
  // Search
  await page.goto('https://omix-help.vercel.app/search?q=getting+started', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  const searchResults = await page.locator('[data-testid="search-result"], .card-shell, article').count();
  console.log(`\nSearch results for "getting started": ${searchResults}`);
  
  await browser.close();
})();
