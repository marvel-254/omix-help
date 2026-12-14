const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', e => console.log('PAGE ERROR:', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE ERROR:', m.text()); });
  
  await page.goto('https://omix-help.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  
  const dom = await page.evaluate(() => {
    const body = document.body;
    // Get all elements with position sticky
    const sticky = Array.from(document.querySelectorAll('*')).filter(el => {
      const s = getComputedStyle(el);
      return s.position === 'sticky' || s.position === 'fixed';
    }).slice(0, 10).map(el => ({
      tag: el.tagName, class: el.className.substring(0, 80), pos: getComputedStyle(el).position, top: getComputedStyle(el).top, height: el.offsetHeight
    }));
    
    // Full HTML snapshot
    const html = document.documentElement.outerHTML.substring(0, 2000);
    
    return { sticky, htmlSnippet: html.substring(0, 1500) };
  });
  
  console.log('Sticky/fixed elements:', JSON.stringify(dom.sticky, null, 2));
  console.log('\nHTML snapshot:', dom.htmlSnippet);
  
  await browser.close();
})();
