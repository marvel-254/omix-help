const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  // GitHub docs - try a specific page
  console.log('=== GITHUB DOCS ===');
  await page.goto('https://docs.github.com/en', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2500);
  
  const githubLayout = await page.evaluate(() => {
    const header = document.querySelector('header');
    const asides = document.querySelectorAll('aside');
    const main = document.querySelector('main');
    const cards = document.querySelectorAll('[class*="card"], [class*="Box"]');
    const h1 = document.querySelector('h1');
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const bodyStyle = getComputedStyle(document.body);
    
    return {
      headerHeight: header?.offsetHeight,
      asideCount: asides.length,
      mainExists: !!main,
      cardCount: cards.length,
      h1Text: h1?.textContent?.trim(),
      h1Font: h1Style?.fontFamily?.substring(0, 60),
      h1Size: h1Style?.fontSize,
      h1Weight: h1Style?.fontWeight,
      bodyBg: bodyStyle.backgroundColor,
      bodyFont: bodyStyle.fontFamily?.substring(0, 60)
    };
  });
  console.log('Layout:', JSON.stringify(githubLayout, null, 2));
  
  // GitHub article
  console.log('\n=== GITHUB ARTICLE ===');
  await page.goto('https://docs.github.com/en/get-started/quickstart/hello-world', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2000);
  
  const githubArticle = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4'));
    const article = document.querySelector('article, main[role="main"]');
    const toc = document.querySelector('aside[aria-label*="contents" i], [class*="toc"], [class*="outline"]');
    const breadcrumb = document.querySelector('[aria-label*="breadcrumb" i], .breadcrumb, nav[aria-label="Breadcrumb"]');
    const feedback = document.querySelector('[class*="reaction"], button[aria-label*="helpful" i]');
    const nextPrev = document.querySelector('[class*="prev"], [class*="next"], a[rel="prev"], a[rel="next"]');
    
    return {
      headings: headings.map(h => ({ tag: h.tagName, text: h.textContent?.trim().substring(0, 60) })),
      articleExists: !!article,
      articleClass: article?.className?.substring(0, 80),
      tocExists: !!toc,
      tocText: toc?.textContent?.substring(0, 300),
      breadcrumbExists: !!breadcrumb,
      breadcrumbText: breadcrumb?.textContent?.substring(0, 200),
      feedbackExists: !!feedback,
      nextPrevExists: !!nextPrev,
      bodyTextLength: document.body.innerText.length
    };
  });
  console.log('Article:', JSON.stringify(githubArticle, null, 2));
  
  // Atlassian support
  console.log('\n=== ATLASSIAN SUPPORT ===');
  await page.goto('https://support.atlassian.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2500);
  
  const atlassianLayout = await page.evaluate(() => {
    const header = document.querySelector('header');
    const asides = document.querySelectorAll('aside');
    const cards = document.querySelectorAll('[class*="card"], [class*="Card"]');
    const h1 = document.querySelector('h1');
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const bodyStyle = getComputedStyle(document.body);
    
    return {
      headerHeight: header?.offsetHeight,
      asideCount: asides.length,
      cardCount: cards.length,
      h1Text: h1?.textContent?.trim(),
      h1Font: h1Style?.fontFamily?.substring(0, 60),
      h1Size: h1Style?.fontSize,
      h1Weight: h1Style?.fontWeight,
      bodyBg: bodyStyle.backgroundColor,
      bodyFont: bodyStyle.fontFamily?.substring(0, 60)
    };
  });
  console.log('Layout:', JSON.stringify(atlassianLayout, null, 2));
  
  // Atlassian article
  console.log('\n=== ATLASSIAN ARTICLE ===');
  await page.goto('https://support.atlassian.com/jira-service-management-cloud/docs/what-is-jira-service-management/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2000);
  
  const atlassianArticle = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3'));
    const article = document.querySelector('article, main');
    const toc = document.querySelector('[class*="toc"], [class*="outline"], aside');
    const breadcrumb = document.querySelector('[aria-label*="breadcrumb" i], .breadcrumb');
    const feedback = document.querySelector('[class*="helpful"], [class*="feedback"]');
    
    return {
      headings: headings.map(h => ({ tag: h.tagName, text: h.textContent?.trim().substring(0, 60) })),
      articleExists: !!article,
      tocExists: !!toc,
      breadcrumbExists: !!breadcrumb,
      feedbackExists: !!feedback,
      bodyTextLength: document.body.innerText.length
    };
  });
  console.log('Article:', JSON.stringify(atlassianArticle, null, 2));
  
  // Vercel docs
  console.log('\n=== VERCEL DOCS ===');
  await page.goto('https://vercel.com/docs', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2500);
  
  const vercelLayout = await page.evaluate(() => {
    const header = document.querySelector('header');
    const asides = document.querySelectorAll('aside');
    const main = document.querySelector('main');
    const cards = document.querySelectorAll('[class*="card"], [class*="Card"]');
    const h1 = document.querySelector('h1');
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const bodyStyle = getComputedStyle(document.body);
    
    return {
      headerHeight: header?.offsetHeight,
      asideCount: asides.length,
      mainExists: !!main,
      cardCount: cards.length,
      h1Text: h1?.textContent?.trim(),
      h1Font: h1Style?.fontFamily?.substring(0, 60),
      h1Size: h1Style?.fontSize,
      h1Weight: h1Style?.fontWeight,
      bodyBg: bodyStyle.backgroundColor,
      bodyFont: bodyStyle.fontFamily?.substring(0, 60)
    };
  });
  console.log('Layout:', JSON.stringify(vercelLayout, null, 2));
  
  // Vercel article
  console.log('\n=== VERCEL ARTICLE ===');
  await page.goto('https://vercel.com/docs/getting-started', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2000);
  
  const vercelArticle = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3'));
    const article = document.querySelector('article, main[role="main"]');
    const toc = document.querySelector('aside[aria-label*="contents" i], [class*="toc"], [class*="outline"]');
    const breadcrumb = document.querySelector('[aria-label*="breadcrumb" i], .breadcrumb, nav[aria-label="Breadcrumb"]');
    
    return {
      headings: headings.map(h => ({ tag: h.tagName, text: h.textContent?.trim().substring(0, 60) })),
      articleExists: !!article,
      articleClass: article?.className?.substring(0, 80),
      tocExists: !!toc,
      tocText: toc?.textContent?.substring(0, 300),
      breadcrumbExists: !!breadcrumb,
      breadcrumbText: breadcrumb?.textContent?.substring(0, 200),
      bodyTextLength: document.body.innerText.length
    };
  });
  console.log('Article:', JSON.stringify(vercelArticle, null, 2));
  
  await browser.close();
})();
