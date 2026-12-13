const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  const articleSlugs = [
    'getting-started-with-aide',
    'getting-started-with-bro',
    'getting-started-with-omix-websites',
  ];
  
  for (const slug of articleSlugs) {
    await page.goto(`https://omix-help.vercel.app/articles/${slug}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    const title = await page.locator('h1').first().textContent();
    const bodyText = await page.locator('body').innerText();
    const is404 = bodyText.includes('404') || bodyText.includes('not found');
    
    console.log(`${slug}: "${title}" - 404: ${is404}`);
  }
  
  await browser.close();
})();
