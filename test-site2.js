const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  console.log('Testing homepage...');
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'networkidle', timeout: 30000 });
  
  // Check header
  const header = await page.locator('header');
  const headerBox = await header.boundingBox();
  console.log('Header size:', headerBox);
  
  // Check if mobile menu is open
  const mobileMenu = await page.locator('#mobile-menu');
  const isMobileMenuVisible = await mobileMenu.isVisible();
  console.log('Mobile menu visible:', isMobileMenuVisible);
  
  // Navigate using direct URL
  console.log('Navigating to /products...');
  await page.goto('https://omix-help.vercel.app/products', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'products.png', fullPage: true });
  console.log('Products page screenshot saved');
  
  const productCards = await page.locator('.card-shell').count();
  console.log('Product cards:', productCards);
  
  console.log('Navigating to /articles...');
  await page.goto('https://omix-help.vercel.app/articles', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'articles.png', fullPage: true });
  console.log('Articles page screenshot saved');
  
  const articleCards = await page.locator('.card-shell').count();
  console.log('Article cards:', articleCards);
  
  console.log('Navigating to /contact...');
  await page.goto('https://omix-help.vercel.app/contact', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'contact.png', fullPage: true });
  console.log('Contact page screenshot saved');
  
  console.log('Navigating to /search...');
  await page.goto('https://omix-help.vercel.app/search', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'search.png', fullPage: true });
  console.log('Search page screenshot saved');
  
  // Test search functionality
  await page.fill('input[type="search"]', 'getting started');
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'search-results.png', fullPage: true });
  console.log('Search results screenshot saved');
  
  // Test dark mode
  console.log('Testing dark mode...');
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
  
  // Check for CSS custom properties
  const styles = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return {
      shadowSm: root.getPropertyValue('--shadow-sm'),
      easeSpring: root.getPropertyValue('--ease-spring'),
      radiusShell: root.getPropertyValue('--radius-shell'),
      colorCanvas: root.getPropertyValue('--color-canvas'),
      colorText: root.getPropertyValue('--color-text'),
    };
  });
  console.log('CSS custom properties:', styles);
  
  // Check reveal elements
  const revealCount = await page.locator('.reveal').count();
  console.log('Reveal elements:', revealCount);
  
  // Check font loading
  const fonts = await page.evaluate(() => {
    return Array.from(document.fonts).map(f => f.family);
  });
  console.log('Loaded fonts:', fonts);
  
  await browser.close();
  console.log('All tests completed!');
})();
