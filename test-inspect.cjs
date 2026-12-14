const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true });
  const page = await browser.newPage();
  
  // Enable console logging from the page
  const logs = [];
  page.on('console', msg => logs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => logs.push(`[pageerror] ${err.message}`));
  
  // Collect all CSS
  const styles = await page.goto('https://omix-help.vercel.app/', { waitUntil: 'networkidle' }).then(() => page.evaluate(() => {
    const sheets = Array.from(document.styleSheets);
    return sheets.map(s => {
      try {
        const rules = Array.from(s.cssRules || []).map(r => r.cssText).join('\n');
        return `/* ${s.href || 'inline'} */\n${rules}`;
      } catch(e) {
        return `/* Error reading ${s.href}: ${e.message} */`;
      }
    }).join('\n\n');
  }));
  
  console.log('CSS files loaded:', styles.split('/*').length - 1);
  console.log('First 3000 chars of CSS:\n', styles.substring(0, 3000));
  
  await browser.close();
})();
