const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(e.message));
  
  await page.goto('https://omix-help.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  const info = await page.evaluate(() => {
    const html = document.documentElement;
    const body = document.body;
    const header = document.querySelector('header');
    const main = document.querySelector('main');
    const footer = document.querySelector('footer');
    
    const get = (el, prop) => el ? getComputedStyle(el)[prop] : 'N/A';
    
    return {
      html: {
        className: html.className,
        backgroundColor: get(html, 'backgroundColor'),
        color: get(html, 'color'),
      },
      body: {
        className: body.className,
        display: get(body, 'display'),
        flexDirection: get(body, 'flexDirection'),
        minHeight: get(body, 'minHeight'),
        backgroundColor: get(body, 'backgroundColor'),
        color: get(body, 'color'),
        overflow: get(body, 'overflow'),
      },
      header: {
        position: get(header, 'position'),
        top: get(header, 'top'),
        height: header?.offsetHeight,
        display: get(header, 'display'),
        backgroundColor: get(header, 'backgroundColor'),
        zIndex: get(header, 'zIndex'),
      },
      main: {
        display: get(main, 'display'),
        backgroundColor: get(main, 'backgroundColor'),
        padding: get(main, 'paddingTop'),
        minHeight: get(main, 'minHeight'),
      },
      footer: {
        display: get(footer, 'display'),
        backgroundColor: get(footer, 'backgroundColor'),
      },
      sectionCount: document.querySelectorAll('section').length,
      cardCount: document.querySelectorAll('[class*="card"]').length,
      visibleElements: Array.from(document.body.querySelectorAll('*')).filter(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      }).length,
    };
  });
  
  console.log('=== HTML/Body ===');
  console.log(JSON.stringify(info.html, null, 2));
  console.log('\n=== Body ===');
  console.log(JSON.stringify(info.body, null, 2));
  console.log('\n=== Header ===');
  console.log(JSON.stringify(info.header, null, 2));
  console.log('\n=== Main ===');
  console.log(JSON.stringify(info.main, null, 2));
  console.log('\n=== Stats ===');
  console.log(`sections: ${info.sectionCount}, cards: ${info.cardCount}, visible elements: ${info.visibleElements}`);
  console.log('\n=== Errors ===');
  errors.forEach(e => console.log('  ERROR:', e.substring(0, 200)));
  if (!errors.length) console.log('  None');
  
  await browser.close();
})();
