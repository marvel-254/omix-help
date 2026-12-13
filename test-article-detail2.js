const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  // Test with cache busting
  await page.goto('https://omix-help.vercel.app/articles/getting-started-with-aide?t=' + Date.now(), { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);
  
  console.log('Title:', await page.locator('h1').first().textContent());
  console.log('URL:', page.url());
  
  const bodyText = await page.locator('body').innerText();
  console.log('Body preview:', bodyText.substring(0, 500));
  
  const is404 = bodyText.includes('404') || bodyText.includes('not found');
  console.log('Is 404:', is404);
  
  // Check article content
  const articleContent = await page.locator('article').count();
  console.log('Article element:', articleContent);
  
  // Check for content
  const proseContent = await page.locator('.prose-custom').count();
  console.log('Prose content:', proseContent);
  
  await page.screenshot({ path: 'article-test.png', fullPage: true });
  
  await browser.close();
})();
