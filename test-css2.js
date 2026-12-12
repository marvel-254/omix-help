const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  // Check the actual CSS rule for .flex
  const flexRules = await page.evaluate(() => {
    const results = [];
    for (const sheet of document.styleSheets) {
      try {
        if (sheet.cssRules) {
          for (const rule of sheet.cssRules) {
            if (rule.selectorText && rule.selectorText.includes('.flex')) {
              results.push({
                selector: rule.selectorText,
                cssText: rule.cssText
              });
            }
          }
        }
      } catch (e) {}
    }
    return results;
  });
  console.log('Flex rules:', flexRules);
  
  // Check what's overriding display on body
  const bodyComputed = await page.evaluate(() => {
    const b = document.body;
    const cs = getComputedStyle(b);
    // Get all CSS declarations for body
    const rules = [];
    for (const sheet of document.styleSheets) {
      try {
        if (sheet.cssRules) {
          for (const rule of sheet.cssRules) {
            if (rule.selectorText && (rule.selectorText === 'body' || rule.selectorText.includes('body'))) {
              rules.push(rule.cssText);
            }
          }
        }
      } catch (e) {}
    }
    return {
      display: cs.display,
      rules: rules
    };
  });
  console.log('Body computed:', bodyComputed);
  
  // Check the header inner flex
  const headerInnerFlex = await page.locator('header > .container-homepage > div.flex').first();
  const innerFlexComputed = await headerInnerFlex.evaluate(el => {
    const cs = getComputedStyle(el);
    return {
      display: cs.display,
      height: cs.height,
      className: el.className,
    };
  });
  console.log('Header inner flex:', innerFlexComputed);
  
  // Check if there's a global reset or something
  const allDivs = await page.evaluate(() => {
    const divs = document.querySelectorAll('div');
    let flexCount = 0;
    let blockCount = 0;
    for (const div of divs) {
      if (div.classList.contains('flex')) {
        const cs = getComputedStyle(div);
        if (cs.display === 'flex') flexCount++;
        else blockCount++;
      }
    }
    return { flexCount, blockCount };
  });
  console.log('Divs with .flex class:', allDivs);
  
  await browser.close();
})();
