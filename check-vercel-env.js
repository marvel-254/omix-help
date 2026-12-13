const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  // Check articles listing API
  await page.goto('https://omix-help.vercel.app/api/search?search=articles', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  
  console.log('Search API response:');
  const bodyText = await page.locator('body').innerText();
  console.log(bodyText.substring(0, 500));
  
  await browser.close();
})();
