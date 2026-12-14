const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  await page.goto('https://omix-help.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  const css = await page.evaluate(() => {
    const sheets = Array.from(document.styleSheets);
    const cssText = sheets.map(s => {
      try {
        return Array.from(s.cssRules).map(r => r.cssText).join('\n');
      } catch(e) { return ''; }
    }).join('\n');
    return cssText;
  });
  
  // Check for key Tailwind classes
  const checks = [
    'bg-background', 'bg-canvas-warm', 'text-foreground', 'text-text-muted',
    'border-border', 'border-b', 'sticky', 'flex', 'flex-col',
    'backdrop-blur', 'rounded-full', 'font-semibold',
    'min-h-screen', 'gap-', 'p-', 'm-', 'w-', 'h-',
    'shadow', 'z-', 'max-w-', 'container-homepage',
    'font-serif', 'font-sans', 'font-mono',
    '--color-canvas', '--color-text', '--color-border', '--color-background',
    'reveal', 'animate-slide-down', 'card-shell', 'card-core',
    'noise-overlay',
  ];
  
  console.log('CSS size:', (css.length / 1024).toFixed(1), 'KB');
  console.log('\nCSS feature checks:');
  for (const check of checks) {
    const found = css.includes(check);
    if (!found && (check.includes('container') || check.includes('noise') || check.includes('card-shell'))) {
      console.log(`  ❌ ${check} NOT FOUND`);
    } else if (found) {
      console.log(`  ✅ ${check}`);
    } else {
      console.log(`  ⚠️  ${check} not found`);
    }
  }
  
  // Show a sample of the CSS to verify it's Tailwind
  const tailwindIndicators = css.includes('tailwind') || css.includes('-tw-') || css.includes('@layer');
  console.log('\nTailwind indicators:', tailwindIndicators);
  console.log('First 500 chars of CSS:\n', css.substring(0, 500));
  
  // Check computed styles of key elements
  const computed = await page.evaluate(() => {
    const tests = [
      { sel: 'body', prop: 'backgroundColor' },
      { sel: 'body', prop: 'color' },
      { sel: 'header', prop: 'backgroundColor' },
      { sel: 'h1', prop: 'fontFamily' },
      { sel: 'h1', prop: 'fontSize' },
    ];
    return tests.map(t => ({ sel: t.sel, prop: t.prop, value: getComputedStyle(document.querySelector(t.sel))[t.prop] }));
  });
  
  console.log('\nComputed styles:');
  computed.forEach(c => console.log(`  ${c.sel}.${c.prop}: ${c.value}`));
  
  await browser.close();
})();
