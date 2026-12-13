const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  const helpCenters = [
    { name: 'Stripe', url: 'https://support.stripe.com' },
    { name: 'Linear', url: 'https://linear.app/docs' },
    { name: 'Notion', url: 'https://www.notion.so/help' },
    { name: 'Vercel', url: 'https://vercel.com/docs' },
    { name: 'GitHub', url: 'https://docs.github.com' },
    { name: 'Atlassian', url: 'https://support.atlassian.com' },
    { name: 'Intercom', url: 'https://help.intercom.com' },
    { name: 'Zendesk', url: 'https://support.zendesk.com' },
  ];
  
  for (const hc of helpCenters) {
    try {
      console.log(`\n=== ${hc.name} ===`);
      await page.goto(hc.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(2000);
      
      const title = await page.title();
      console.log(`Title: ${title}`);
      
      // Check for key elements
      const searchInput = await page.locator('input[type="search"], input[placeholder*="search" i], input[aria-label*="search" i]').count();
      console.log(`Search: ${searchInput > 0 ? '✅' : '❌'}`);
      
      const nav = await page.locator('nav[aria-label*="breadcrumb" i], .breadcrumb, nav.breadcrumbs').count();
      console.log(`Breadcrumbs: ${nav > 0 ? '✅' : '❌'}`);
      
      const sidebar = await page.locator('aside, .sidebar, [role="navigation"]').count();
      console.log(`Sidebar nav: ${sidebar > 0 ? '✅' : '❌'}`);
      
      const categories = await page.locator('[class*="category"], [class*="section"], [class*="topic"]').count();
      console.log(`Category sections: ${categories}`);
      
      const articleLinks = await page.locator('a[href*="/articles/"], a[href*="/help/"], a[href*="/docs/"]').count();
      console.log(`Article links visible: ${articleLinks}`);
      
      const toc = await page.locator('[class*="toc"], [class*="table-of-contents"], nav[aria-label*="contents" i]').count();
      console.log(`Table of contents: ${toc > 0 ? '✅' : '❌'}`);
      
      const darkMode = await page.locator('button[aria-label*="theme" i], button[aria-label*="dark" i]').count();
      console.log(`Dark mode toggle: ${darkMode > 0 ? '✅' : '❌'}`);
      
      // Take screenshot
      await page.screenshot({ path: `hc-${hc.name.toLowerCase()}.png`, fullPage: true });
      
    } catch (e) {
      console.log(`Error: ${e.message}`);
    }
  }
  
  await browser.close();
})();
