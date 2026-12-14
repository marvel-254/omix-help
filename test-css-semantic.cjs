const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('https://omix-help.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  const css = await page.evaluate(() => {
    const sheets = Array.from(document.styleSheets);
    return sheets.map(s => {
      try { return Array.from(s.cssRules).map(r => r.cssText).join('\n'); } catch(e) { return ''; }
    }).join('\n');
  });
  
  // Look for --color-background usage
  const bgLines = css.split('\n').filter(l => l.includes('--color-background') || l.includes('background'));
  console.log('Lines with --color-background or background (first 30):');
  bgLines.slice(0, 30).forEach(l => console.log(' ', l.substring(0, 120)));
  
  // Check if there's a @theme section
  const themeSection = css.includes('@theme') || css.includes('@layer utilities');
  console.log('\n@theme present:', themeSection);
  
  // Check specific class definitions
  const testClasses = ['.bg-background', '.text-foreground', '.border-border', '.bg-canvas-warm', '.text-text-muted'];
  for (const cls of testClasses) {
    const found = css.includes(cls);
    console.log(`${cls}: ${found ? 'found' : 'MISSING'}`);
  }
  
  await browser.close();
})();
