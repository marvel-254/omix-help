const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  // Get header HTML and classes
  const headerHtml = await page.locator('header').innerHTML();
  console.log('Header HTML (first 3000):', headerHtml.substring(0, 3000));
  
  // Get computed styles for header
  const styles = await page.evaluate(() => {
    const h = document.querySelector('header');
    const cs = getComputedStyle(h);
    return {
      position: cs.position,
      top: cs.top,
      zIndex: cs.zIndex,
      height: cs.height,
      minHeight: cs.minHeight,
      maxHeight: cs.maxHeight,
      overflow: cs.overflow,
      display: cs.display,
      flexDirection: cs.flexDirection,
    };
  });
  console.log('Header computed styles:', styles);
  
  // Check container-homepage inside header
  const container = await page.locator('header > .container-homepage');
  const containerStyles = await page.evaluate(() => {
    const c = document.querySelector('header > .container-homepage');
    if (!c) return null;
    const cs = getComputedStyle(c);
    return {
      display: cs.display,
      height: cs.height,
      minHeight: cs.minHeight,
      flexDirection: cs.flexDirection,
    };
  });
  console.log('Container styles:', containerStyles);
  
  // Check the inner flex div
  const innerFlex = await page.locator('header > .container-homepage > div.flex');
  const innerFlexStyles = await page.evaluate(() => {
    const c = document.querySelector('header > .container-homepage > div.flex');
    if (!c) return null;
    const cs = getComputedStyle(c);
    return {
      height: cs.height,
      minHeight: cs.minHeight,
      display: cs.display,
      flexDirection: cs.flexDirection,
      overflow: cs.overflow,
    };
  });
  console.log('Inner flex styles:', innerFlexStyles);
  
  // Count children of inner flex
  const children = await page.locator('header > .container-homepage > div.flex > *').count();
  console.log('Inner flex direct children:', children);
  
  // Check each child
  for (let i = 0; i < children; i++) {
    const child = page.locator('header > .container-homepage > div.flex > *').nth(i);
    const box = await child.boundingBox();
    const html = await child.innerHTML();
    console.log(`Child ${i}:`, box, html.substring(0, 200));
  }
  
  await browser.close();
})();
