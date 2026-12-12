const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  // Check header details
  const header = await page.locator('header');
  const headerBox = await header.boundingBox();
  console.log('Header box:', headerBox);
  
  // Check if mobile menu is rendered
  const mobileMenu = await page.locator('#mobile-menu');
  const mobileMenuVisible = await mobileMenu.isVisible();
  console.log('Mobile menu visible:', mobileMenuVisible);
  
  if (mobileMenuVisible) {
    const mobileMenuBox = await mobileMenu.boundingBox();
    console.log('Mobile menu box:', mobileMenuBox);
  }
  
  // Check nav
  const nav = await page.locator('nav[aria-label="Main navigation"]');
  const navBox = await nav.boundingBox();
  console.log('Nav box:', navBox);
  
  // Check all header children
  const headerChildren = await header.locator('> div').all();
  console.log('Header direct children:', headerChildren.length);
  
  for (let i = 0; i < headerChildren.length; i++) {
    const child = headerChildren[i];
    const box = await child.boundingBox();
    const html = await child.innerHTML();
    console.log(`Child ${i}:`, box, html.substring(0, 200));
  }
  
  // Check for sticky issues
  const headerStyle = await page.evaluate(() => {
    const h = document.querySelector('header');
    return {
      position: getComputedStyle(h).position,
      top: getComputedStyle(h).top,
      height: getComputedStyle(h).height,
      overflow: getComputedStyle(h).overflow,
    };
  });
  console.log('Header computed styles:', headerStyle);
  
  await browser.close();
})();
