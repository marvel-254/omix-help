const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  // Check products page full content
  await page.goto('https://omix-help.vercel.app/products', { waitUntil: 'networkidle' });
  const bodyText = await page.locator('body').innerText();
  console.log('Products page body text (first 2000):', bodyText.substring(0, 2000));
  
  // Check what sections exist
  const sections = await page.locator('section').count();
  console.log('Products page sections:', sections);
  
  const sectionHtmls = await page.locator('section').allInnerTexts();
  sectionHtmls.forEach((t, i) => console.log(`Section ${i}:`, t.substring(0, 300)));
  
  // Check articles page
  await page.goto('https://omix-help.vercel.app/articles', { waitUntil: 'networkidle' });
  const articlesBody = await page.locator('body').innerText();
  console.log('\nArticles page body text (first 2000):', articlesBody.substring(0, 2000));
  
  // Check home page sections
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'networkidle' });
  const homeSections = await page.locator('section').allInnerTexts();
  homeSections.forEach((t, i) => console.log(`\nHome Section ${i}:`, t.substring(0, 300)));
  
  await browser.close();
})();
