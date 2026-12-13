const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  await page.goto('https://omix-help.vercel.app/categories/getting-started-aide', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  
  const bodyText = await page.locator('body').innerText();
  console.log('=== Category Page Content ===');
  console.log(bodyText);
  console.log('\n=== HTML snippet ===');
  const html = await page.locator('main').innerHTML();
  console.log(html.substring(0, 2000));
  
  await browser.close();
})();
