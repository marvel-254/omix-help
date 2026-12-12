const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  console.log('Testing homepage...');
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'networkidle', timeout: 30000 });
  
  // Take screenshot
  await page.screenshot({ path: 'homepage.png', fullPage: true });
  console.log('Homepage screenshot saved');
  
  // Check for design elements
  const heroTitle = await page.locator('h1#hero-heading').textContent();
  console.log('Hero title:', heroTitle);
  
  const eyebrow = await page.locator('.eyebrow').first().textContent();
  console.log('Eyebrow:', eyebrow);
  
  const searchInput = await page.locator('input[type="search"]').first();
  const searchBox = await searchInput.boundingBox();
  console.log('Search input size:', searchBox);
  
  // Check cards
  const cards = await page.locator('.card-shell').count();
  console.log('Card shells found:', cards);
  
  // Check header
  const header = await page.locator('header').boundingBox();
  console.log('Header size:', header);
  
  // Test navigation
  await page.click('a[href="/products"]');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'products.png', fullPage: true });
  console.log('Products page screenshot saved');
  
  await page.click('a[href="/articles"]');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'articles.png', fullPage: true });
  console.log('Articles page screenshot saved');
  
  await page.click('a[href="/contact"]');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'contact.png', fullPage: true });
  console.log('Contact page screenshot saved');
  
  await page.click('a[href="/search"]');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'search.png', fullPage: true });
  console.log('Search page screenshot saved');
  
  // Test dark mode
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'networkidle' });
  const themeBtn = await page.locator('button[aria-label="Theme selector"]');
  await themeBtn.click();
  await page.waitForTimeout(100);
  await page.locator('text=Dark').click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'homepage-dark.png', fullPage: true });
  console.log('Dark mode screenshot saved');
  
  const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  console.log('Dark mode active:', isDark);
  
  await browser.close();
  console.log('All tests completed!');
})();
