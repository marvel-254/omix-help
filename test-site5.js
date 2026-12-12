const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  // Check products page without networkidle
  await page.goto('https://omix-help.vercel.app/products', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await page.waitForTimeout(2000);
  
  const bodyText = await page.locator('body').innerText();
  console.log('Products page body text (first 2000):', bodyText.substring(0, 2000));
  
  // Check sections
  const sections = await page.locator('section').allInnerTexts();
  sections.forEach((t, i) => console.log(`\nSection ${i}:`, t.substring(0, 300)));
  
  await browser.close();
})();
