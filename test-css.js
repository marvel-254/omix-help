const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  // Check loaded stylesheets
  const stylesheets = await page.evaluate(() => {
    return Array.from(document.styleSheets).map(s => ({
      href: s.href,
      rules: s.cssRules ? s.cssRules.length : 'no access'
    }));
  });
  console.log('Stylesheets:', stylesheets);
  
  // Check for Tailwind classes in CSS
  const hasFlex = await page.evaluate(() => {
    for (const sheet of document.styleSheets) {
      try {
        if (sheet.cssRules) {
          for (const rule of sheet.cssRules) {
            if (rule.cssText && rule.cssText.includes('.flex {') || rule.cssText?.includes('display: flex')) {
              return true;
            }
          }
        }
      } catch (e) {}
    }
    return false;
  });
  console.log('Has .flex class:', hasFlex);
  
  // Check if Tailwind is being loaded
  const bodyClass = await page.locator('body').getAttribute('class');
  console.log('Body class attribute:', bodyClass);
  
  // Check header class
  const headerClass = await page.locator('header').getAttribute('class');
  console.log('Header class attribute:', headerClass);
  
  // Check container-homepage
  const containerClass = await page.locator('.container-homepage').first().getAttribute('class');
  console.log('Container class:', containerClass);
  
  // Check a specific element with flex class
  const flexElement = await page.locator('.flex').first();
  const flexStyle = await flexElement.evaluate(el => getComputedStyle(el).display);
  console.log('First .flex element display:', flexStyle);
  
  await browser.close();
})();
