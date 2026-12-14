const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  await page.goto('https://omix-help.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  const info = await page.evaluate(() => {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    const allHeaders = document.querySelectorAll('header, nav, [role="banner"]');
    
    return {
      headerExists: !!header,
      navExists: !!nav,
      allHeaders: Array.from(allHeaders).map(el => ({
        tag: el.tagName,
        class: el.className,
        position: getComputedStyle(el).position,
        top: getComputedStyle(el).top,
        height: el.offsetHeight,
        display: getComputedStyle(el).display,
        bg: getComputedStyle(el).backgroundColor,
      })),
      bodyChildren: Array.from(document.body.children).map(el => ({
        tag: el.tagName,
        class: el.className,
        id: el.id,
      })),
    };
  });
  
  console.log('Header exists:', info.headerExists);
  console.log('Nav exists:', info.navExists);
  console.log('\nAll header-like elements:');
  info.allHeaders.forEach(h => console.log(`  ${h.tag}.${h.class}: pos=${h.position} top=${h.top} h=${h.height} disp=${h.display} bg=${h.bg}`));
  console.log('\nBody children:');
  info.bodyChildren.forEach(c => console.log(`  ${c.tag}#${c.id}.${c.class}`));
  
  await browser.close();
})();
