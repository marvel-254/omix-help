const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  // Deep dive into Stripe support
  console.log('=== STRIPE SUPPORT ===');
  await page.goto('https://support.stripe.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2500);
  
  const stripeLayout = await page.evaluate(() => {
    const header = document.querySelector('header');
    const asides = document.querySelectorAll('aside');
    const main = document.querySelector('main');
    const sections = document.querySelectorAll('section');
    const cards = document.querySelectorAll('[class*="card"]');
    const h1 = document.querySelector('h1');
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const bodyStyle = getComputedStyle(document.body);
    
    return {
      header: header ? { height: header.offsetHeight, classes: header.className?.substring(0, 80) } : null,
      asideCount: asides.length,
      mainExists: !!main,
      sectionCount: sections.length,
      cardCount: cards.length,
      h1Text: h1?.textContent?.trim(),
      h1Font: h1Style?.fontFamily?.substring(0, 60),
      h1Size: h1Style?.fontSize,
      h1Weight: h1Style?.fontWeight,
      bodyBg: bodyStyle.backgroundColor,
      bodyFont: bodyStyle.fontFamily?.substring(0, 60)
    };
  });
  console.log('Layout:', JSON.stringify(stripeLayout, null, 2));
  
  // Check a Stripe article
  console.log('\n=== STRIPE ARTICLE ===');
  await page.goto('https://support.stripe.com/questions/create-and-manage-payment-links', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2000);
  
  const stripeArticle = await page.evaluate(() => {
    const article = document.querySelector('article');
    const headings = Array.from(document.querySelectorAll('h1, h2, h3'));
    const toc = document.querySelector('[class*="toc"], [class*="outline"], aside');
    const breadcrumb = document.querySelector('[aria-label*="breadcrumb" i], .breadcrumb');
    const feedback = document.querySelector('button[aria-label*="helpful" i], button[aria-label*="feedback" i]');
    const related = document.querySelector('[class*="related"], [class*="see-also"]');
    
    return {
      articleExists: !!article,
      articleClass: article?.className?.substring(0, 80),
      headings: headings.map(h => ({ tag: h.tagName, text: h.textContent?.trim().substring(0, 60) })),
      tocExists: !!toc,
      tocText: toc?.textContent?.substring(0, 300),
      breadcrumbExists: !!breadcrumb,
      breadcrumbText: breadcrumb?.textContent?.substring(0, 200),
      feedbackExists: !!feedback,
      relatedExists: !!related,
      bodyTextLength: document.body.innerText.length
    };
  });
  console.log('Article:', JSON.stringify(stripeArticle, null, 2));
  
  // Notion help
  console.log('\n=== NOTION HELP ===');
  await page.goto('https://www.notion.so/help', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2500);
  
  const notionLayout = await page.evaluate(() => {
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
  console.log('Layout:', JSON.stringify(notionLayout, null, 2));
  
  // Notion article
  console.log('\n=== NOTION ARTICLE ===');
  await page.goto('https://www.notion.so/help/get-started-with-notion', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(2000);
  
  const notionArticle = await page.evaluate(() => {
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
  console.log('Article:', JSON.stringify(notionArticle, null, 2));
  
  await browser.close();
})();
