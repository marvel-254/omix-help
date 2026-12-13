const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  // Deep dive into Linear docs
  console.log('=== LINEAR DOCS (premium SaaS help center) ===');
  await page.goto('https://linear.app/docs', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2500);
  
  const linearTitle = await page.title();
  console.log(`Title: ${linearTitle}`);
  
  // Check layout structure
  const layout = await page.evaluate(() => {
    const body = document.body;
    const header = document.querySelector('header');
    const navs = document.querySelectorAll('nav');
    const asides = document.querySelectorAll('aside');
    const headings = document.querySelectorAll('h1, h2, h3');
    return {
      hasHeader: !!header,
      headerHeight: header ? header.offsetHeight : 0,
      navCount: navs.length,
      asideCount: asides.length,
      headingCount: headings.length,
      firstHeadings: Array.from(headings).slice(0, 10).map(h => h.textContent?.trim())
    };
  });
  console.log('Layout:', JSON.stringify(layout, null, 2));
  
  // Check what visual elements they have
  const visual = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const bodyStyle = getComputedStyle(document.body);
    return {
      bodyFont: bodyStyle.fontFamily?.substring(0, 60),
      bodyBg: bodyStyle.backgroundColor,
      h1Font: h1Style?.fontFamily?.substring(0, 60),
      h1Size: h1Style?.fontSize,
      h1Weight: h1Style?.fontWeight,
      h1LetterSpacing: h1Style?.letterSpacing
    };
  });
  console.log('Visual:', JSON.stringify(visual, null, 2));
  
  // Check article structure
  console.log('\n=== ARTICLE PAGE DEEP DIVE ===');
  await page.goto('https://linear.app/docs/linear-for-startups', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2000);
  
  const articleStructure = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4'));
    const articleContent = document.querySelector('article, main, [class*="article"], [class*="content"]');
    const toc = document.querySelector('[class*="toc"], [class*="outline"], aside nav');
    return {
      headings: headings.map(h => ({ tag: h.tagName, text: h.textContent?.trim().substring(0, 50) })),
      hasArticle: !!articleContent,
      articleClass: articleContent?.className?.substring(0, 80),
      tocText: toc ? toc.textContent?.substring(0, 200) : null,
      bodyTextLength: document.body.innerText.length
    };
  });
  console.log('Article structure:', JSON.stringify(articleStructure.headings?.slice(0, 15), null, 2));
  console.log('TOC:', articleStructure.tocText);
  
  // Check footer
  console.log('\n=== FOOTER ANALYSIS ===');
  const footer = await page.evaluate(() => {
    const footer = document.querySelector('footer');
    return footer ? { text: footer.innerText.substring(0, 300), links: footer.querySelectorAll('a').length } : null;
  });
  console.log('Footer:', footer);
  
  await browser.close();
})();
