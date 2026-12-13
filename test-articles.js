const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  // Test article detail pages
  const articleSlugs = [
    'getting-started-with-aide',
    'setting-up-your-aide-account',
    'aide-pricing-and-plans',
    'getting-started-with-bro',
    'channels-threads-direct-messages',
    'bro-integrations',
    'getting-started-with-omix-websites',
    'templates-design-customization',
    'connecting-custom-domain',
  ];
  
  for (const slug of articleSlugs) {
    await page.goto(`https://omix-help.vercel.app/articles/${slug}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    
    const title = await page.locator('h1').first().textContent();
    const content = await page.locator('article').count();
    console.log(`${slug}: "${title}" - Article element: ${content > 0 ? '✓' : '✗'}`);
  }
  
  await browser.close();
})();
