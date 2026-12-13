const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  const results = { existing: [], missing: [] };
  
  const check = (name, condition) => {
    if (condition) {
      results.existing.push(name);
    } else {
      results.missing.push(name);
    }
  };
  
  // Homepage
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  
  console.log('=== CURRENT STATE AUDIT ===\n');
  console.log('📄 Homepage:');
  check('Hero with search', await page.locator('h1#hero-heading, form[role="search"]').count() > 0);
  check('Product cards', await page.locator('.card-shell').count() >= 3);
  check('Category cards', await page.locator('section[aria-labelledby="categories-heading"]').count() > 0);
  check('Popular articles section', await page.locator('section[aria-labelledby="popular-heading"]').count() > 0);
  check('Recently updated section', await page.locator('section[aria-labelledby="recent-heading"]').count() > 0);
  check('Contact CTA section', await page.locator('section[aria-labelledby="contact-heading"]').count() > 0);
  
  console.log('\n📦 Products:');
  await page.goto('https://omix-help.vercel.app/products', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  check('Products listing', await page.locator('h1').count() > 0);
  check('3+ product cards', await page.locator('.card-shell').count() >= 3);
  
  const productSlugs = ['aide', 'bro', 'omix-websites'];
  for (const slug of productSlugs) {
    await page.goto(`https://omix-help.vercel.app/products/${slug}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    check(`Product detail: ${slug}`, await page.locator('h1').count() > 0);
    check(`Featured articles: ${slug}`, await page.locator('h2').count() >= 2);
  }
  
  console.log('\n📂 Categories:');
  await page.goto('https://omix-help.vercel.app/categories', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  check('Categories listing', await page.locator('h1').count() > 0);
  check('9 category cards', await page.locator('.card-shell').count() >= 9);
  
  console.log('\n📝 Articles:');
  await page.goto('https://omix-help.vercel.app/articles', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  check('Articles listing', await page.locator('h1').count() > 0);
  check('9 article cards', await page.locator('.card-shell').count() >= 9);
  
  console.log('\n📄 Article Detail:');
  await page.goto('https://omix-help.vercel.app/articles/getting-started-with-aide', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  const bodyText = await page.locator('body').innerText();
  check('Article loads (no 404)', !bodyText.includes('404'));
  check('Breadcrumbs', await page.locator('nav[aria-label="Breadcrumb"]').count() > 0);
  check('Prose content area', await page.locator('.prose-custom').count() > 0);
  check('H1 heading', await page.locator('h1').count() > 0);
  check('Multiple H2/H3 headings', await page.locator('h2, h3').count() >= 3);
  check('Product badge', await page.locator('[class*="tag"], [class*="badge"]').count() > 0);
  check('Related articles', await page.locator('[aria-labelledby*="related"]').count() > 0 || bodyText.includes('Related'));
  
  const articleContent = await page.evaluate(() => {
    const prose = document.querySelector('.prose-custom');
    return prose ? prose.innerText.length : 0;
  });
  check('Substantial content (>500 chars)', articleContent > 500);
  
  console.log('\n🔍 Search:');
  await page.goto('https://omix-help.vercel.app/search?q=test', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  check('Search results page', await page.locator('h1').count() > 0);
  check('Search input visible', await page.locator('input[type="search"]').count() > 0);
  
  console.log('\n📧 Contact:');
  await page.goto('https://omix-help.vercel.app/contact', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  check('Contact form', await page.locator('form').count() > 0);
  check('Email link', await page.locator('a[href*="mailto"]').count() > 0);
  check('WhatsApp link', await page.locator('a[href*="wa.me"]').count() > 0);
  check('Social links', await page.locator('a[href*="facebook.com"], a[href*="instagram.com"]').count() >= 6);
  
  console.log('\n🧭 Header/Nav:');
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(500);
  check('Sticky header', (await page.evaluate(() => getComputedStyle(document.querySelector('header')).position)) === 'sticky');
  check('Navigation links', await page.locator('nav[aria-label="Main navigation"] a').count() >= 4);
  check('Theme toggle', await page.locator('button[aria-label*="Theme"]').count() > 0);
  check('Search icon in header', await page.locator('header input, header button[aria-label*="search" i]').count() > 0);
  
  console.log('\n🌙 Dark mode:');
  check('Dark mode toggle works', await page.locator('button[aria-label="Theme selector"]').count() > 0);
  
  console.log('\n🔧 Technical:');
  check('robots.txt', (await page.goto('https://omix-help.vercel.app/robots.txt'))?.ok());
  check('sitemap.xml', (await page.goto('https://omix-help.vercel.app/sitemap.xml'))?.ok());
  check('API health endpoint', (await page.goto('https://omix-help.vercel.app/api/health'))?.ok());
  
  // Summary
  console.log('\n' + '='.repeat(50));
  console.log('✅ EXISTING FEATURES:', results.existing.length);
  results.existing.forEach(f => console.log(`   ✓ ${f}`));
  console.log('\n❌ MISSING FEATURES:', results.missing.length);
  results.missing.forEach(f => console.log(`   ✗ ${f}`));
  
  await browser.close();
})();
