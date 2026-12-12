const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  // Check computed styles on elements with class="flex"
  const results = await page.evaluate(() => {
    const elements = document.querySelectorAll('[class*="flex"]');
    const output = [];
    for (const el of elements) {
      const cs = getComputedStyle(el);
      if (cs.display !== 'block' && cs.display !== 'inline') {
        output.push({
          className: el.className,
          display: cs.display,
          tagName: el.tagName
        });
      }
    }
    return output;
  });
  console.log('Elements with flex in class and non-block display:', results);
  
  // Check body
  const bodyInfo = await page.evaluate(() => {
    const body = document.body;
    const cs = getComputedStyle(body);
    return {
      className: body.className,
      display: cs.display,
      flexDirection: cs.flexDirection,
      minHeight: cs.minHeight
    };
  });
  console.log('Body info:', bodyInfo);
  
  // Check main
  const mainInfo = await page.evaluate(() => {
    const main = document.querySelector('main');
    if (!main) return null;
    const cs = getComputedStyle(main);
    return {
      className: main.className,
      display: cs.display,
      flex: cs.flex
    };
  });
  console.log('Main info:', mainInfo);
  
  await browser.close();
})();
