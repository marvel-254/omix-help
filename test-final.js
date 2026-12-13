const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  console.log('=== TESTING LIVE SITE ===\n');
  
  // Test homepage
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  console.log('--- Homepage ---');
  console.log('Hero title:', await page.locator('h1#hero-heading').textContent());
  console.log('Card shells:', await page.locator('.card-shell').count());
  
  // Test products page
  await page.goto('https://omix-help.vercel.app/products', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  console.log('\n--- Products ---');
  console.log('Title:', await page.locator('h1').first().textContent());
  console.log('Product cards:', await page.locator('.card-shell').count());
  const productTitles = await page.locator('.card-core h3, .card-core h2, a[href*="/products/"] span').allTextContents();
  console.log('Products found:', productTitles.filter(t => t.trim()).slice(0, 10));
  
  // Test categories page
  await page.goto('https://omix-help.vercel.app/categories', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  console.log('\n--- Categories ---');
  console.log('Category cards:', await page.locator('.card-shell').count());
  
  // Test articles page
  await page.goto('https://omix-help.vercel.app/articles', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  console.log('\n--- Articles ---');
  console.log('Article cards:', await page.locator('.card-shell').count());
  const articleTitles = await page.locator('.card-core h3, .card-core h2, a[href*="/articles/"] span').allTextContents();
  console.log('Articles found:', articleTitles.filter(t => t.trim()).slice(0, 10));
  
  // Test contact page
  await page.goto('https://omix-help.vercel.app/contact', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  
  console.log('\n--- Contact Page ---');
  console.log('Page title:', await page.title());
  
  // Check email link
  const emailLink = await page.locator('a[href="mailto:omixsystems@gmail.com"]').count();
  console.log('Email link:', emailLink > 0 ? '✓' : '✗');
  
  // Check WhatsApp link
  const whatsappLink = await page.locator('a[href*="wa.me/25468213649"]').count();
  console.log('WhatsApp link:', whatsappLink > 0 ? '✓' : '✗');
  
  // Check social links
  const socialLinks = await page.locator('a[href*="facebook.com"], a[href*="instagram.com"], a[href*="tiktok.com"], a[href*="linkedin.com"], a[href*="youtube.com"], a[href*="github.com"]').count();
  console.log('Social links:', socialLinks);
  
  // Check Formspree form
  const formspreeForm = await page.locator('form[action*="formspree.io"]').count();
  console.log('Formspree form:', formspreeForm > 0 ? '✓' : '✗');
  
  // Check form fields
  const nameField = await page.locator('input[name="name"]').count();
  const emailField = await page.locator('input[name="email"]').count();
  const categoryField = await page.locator('select[name="category"]').count();
  console.log('Form fields (name/email/category):', nameField, emailField, categoryField);
  
  // Test search
  await page.goto('https://omix-help.vercel.app/search', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  console.log('\n--- Search ---');
  const searchInput = await page.locator('input[type="search"]').count();
  console.log('Search input:', searchInput > 0 ? '✓' : '✗');
  
  // Test dark mode
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(500);
  await page.locator('button[aria-label="Theme selector"]').click();
  await page.waitForTimeout(100);
  await page.locator('text=Dark').click();
  await page.waitForTimeout(500);
  
  console.log('\n--- Dark Mode ---');
  const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  console.log('Dark mode:', isDark ? '✓' : '✗');
  
  // Check console errors
  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  console.log('\n--- Console Errors ---');
  console.log(errors.length > 0 ? errors : 'None');
  
  await page.screenshot({ path: 'final-test.png', fullPage: true });
  console.log('\nScreenshot saved: final-test.png');
  
  await browser.close();
  console.log('\n✅ All tests completed!');
})();
