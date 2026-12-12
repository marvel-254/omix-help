const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  // Check body styles
  const bodyStyles = await page.evaluate(() => {
    const b = document.body;
    const cs = getComputedStyle(b);
    return {
      display: cs.display,
      flexDirection: cs.flexDirection,
      minHeight: cs.minHeight,
      height: cs.height,
      overflow: cs.overflow,
      position: cs.position,
    };
  });
  console.log('Body styles:', bodyStyles);
  
  // Check main
  const mainStyles = await page.evaluate(() => {
    const m = document.querySelector('main');
    if (!m) return null;
    const cs = getComputedStyle(m);
    return {
      display: cs.display,
      flex: cs.flex,
      flexGrow: cs.flexGrow,
    };
  });
  console.log('Main styles:', mainStyles);
  
  // Check if sticky parent issue
  const header = await page.locator('header');
  const headerParent = await header.evaluate((el) => {
    const parent = el.parentElement;
    if (!parent) return null;
    const cs = getComputedStyle(parent);
    return {
      tagName: parent.tagName,
      className: parent.className,
      display: cs.display,
      overflow: cs.overflow,
      position: cs.position,
      height: cs.height,
    };
  });
  console.log('Header parent:', headerParent);
  
  // Check all ancestors for overflow
  const ancestors = await header.evaluate((el) => {
    const results = [];
    let current = el.parentElement;
    while (current && current !== document.body) {
      const cs = getComputedStyle(current);
      if (cs.overflow !== 'visible' || cs.position === 'sticky' || cs.position === 'fixed') {
        results.push({
          tagName: current.tagName,
          className: current.className,
          overflow: cs.overflow,
          position: cs.position,
        });
      }
      current = current.parentElement;
    }
    return results;
  });
  console.log('Ancestors with overflow/position:', ancestors);
  
  await browser.close();
})();
