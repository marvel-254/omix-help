const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/usr/bin/google-chrome-stable',
    headless: true 
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  
  // Check products page HTML
  await page.goto('https://omix-help.vercel.app/products', { waitUntil: 'networkidle' });
  
  const html = await page.content();
  // Find card-related elements
  const cardShells = await page.locator('.card-shell').count();
  const cards = await page.locator('[class*="card"]').count();
  const links = await page.locator('a[href^="/products/"]').count();
  console.log('Products page - card-shell:', cardShells, 'card* classes:', cards, 'product links:', links);
  
  // Get the grid container
  const grid = await page.locator('.grid').first();
  const gridHtml = await grid.innerHTML();
  console.log('Grid HTML (first 2000 chars):', gridHtml.substring(0, 2000));
  
  // Check articles page
  await page.goto('https://omix-help.vercel.app/articles', { waitUntil: 'networkidle' });
  const articleCardShells = await page.locator('.card-shell').count();
  const articleCards = await page.locator('[class*="card"]').count();
  const articleLinks = await page.locator('a[href^="/articles/"]').count();
  console.log('Articles page - card-shell:', articleCardShells, 'card* classes:', articleCards, 'article links:', articleLinks);
  
  // Check search page
  await page.goto('https://omix-help.vercel.app/search', { waitUntil: 'networkidle' });
  const searchCardShells = await page.locator('.card-shell').count();
  const searchCards = await page.locator('[class*="card"]').count();
  console.log('Search page - card-shell:', searchCardShells, 'card* classes:', searchCards);
  
  // Check home page grid
  await page.goto('https://omix-help.vercel.app', { waitUntil: 'networkidle' });
  const grids = await page.locator('.grid').count();
  console.log('Home page grids:', grids);
  
  // Check header details
  const headerHtml = await page.locator('header').innerHTML();
  console.log('Header HTML length:', headerHtml.length);
  console.log('Header HTML (first 2000):', headerHtml.substring(0, 2000));
  
  await browser.close();
})();
