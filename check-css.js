const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  // Check the CSS content from the loaded stylesheet
  const cssContent = await page.evaluate(() => {
    const sheets = Array.from(document.styleSheets);
    let allCss = '';
    for (const sheet of sheets) {
      try {
        if (sheet.cssRules) {
          for (const rule of sheet.cssRules) {
            allCss += rule.cssText + '\n';
          }
        }
      } catch (e) {}
    }
    return allCss;
  });
  
  // Check for flex utilities
  const flexMatches = cssContent.match(/\.flex\s*\{[^}]*display:\s*flex/gi);
  console.log('Flex utility matches:', flexMatches?.length || 0);
  
  // Check for specific class being applied
  const body = document.querySelector('body');
  console.log('Body classList:', Array.from(body.classList));
  
  // Check what display body actually has
  console.log('Body computed display:', getComputedStyle(body).display);
  
  // Check the header
  const header = document.querySelector('header');
  console.log('Header classList:', Array.from(header.classList));
  
  // Check container
  const container = document.querySelector('.container-homepage');
  console.log('Container classList:', Array.from(container.classList));
  console.log('Container computed display:', getComputedStyle(container).display);
  
  // Check inner flex div
  const innerFlex = document.querySelector('header > .container-homepage > div.flex');
  if (innerFlex) {
    console.log('Inner flex classList:', Array.from(innerFlex.classList));
    console.log('Inner flex computed display:', getComputedStyle(innerFlex).display);
    console.log('Inner flex computed height:', getComputedStyle(innerFlex).height);
  }
})();
