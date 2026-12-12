const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  // Check header
  const header = await page.locator('header');
  const headerBox = await header.boundingBox();
  console.log('Header box:', headerBox);
  
  // Check header computed styles
  const headerStyle = await page.evaluate(() => {
    const h = document.querySelector('header');
    return {
      position: getComputedStyle(h).position,
      top: getComputedStyle(h).top,
      height: getComputedStyle(h).height,
    };
  });
  console.log('Header styles:', headerStyle);
  
  // Check body
  const bodyStyle = await page.evaluate(() => {
    const b = document.body;
    return {
      display: getComputedStyle(b).display,
      minHeight: getComputedStyle(b).minHeight,
    };
  });
  console.log('Body styles:', bodyStyle);
  
  // Check nav
  const nav = await page.locator('nav[aria-label="Main navigation"]');
  const navBox = await nav.boundingBox();
  console.log('Nav box:', navBox);
  
  // Test mobile menu
  const mobileBtn = await page.locator('button[aria-label="Toggle menu"]');
  await mobileBtn.click();
  await page.waitForTimeout(300);
  
  const mobileMenu = await page.locator('#mobile-menu');
  const mobileMenuVisible = await mobileMenu.isVisible();
  console.log('Mobile menu visible:', mobileMenuVisible);
  
  if (mobileMenuVisible) {
    const mobileMenuBox = await mobileMenu.boundingBox();
    console.log('Mobile menu box:', mobileMenuBox);
  }
  
  await page.screenshot({ path: 'homepage-final.png', fullPage: true });
  console.log('Screenshot saved');
  
  await browser.close();
})();
