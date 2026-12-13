import { neon } from '@neondatabase/serverless';

const DATABASE_URL = process.env.DATABASE_URL!;
const sql = neon(DATABASE_URL);

async function check() {
  const articles = await sql`
    SELECT slug, title, status, product_id, category_id 
    FROM articles 
    ORDER BY created_at
  `;
  
  console.log('Articles in database:');
  for (const a of articles) {
    console.log(`  - ${a.slug}: "${a.title}" (${a.status})`);
  }
  
  const products = await sql`SELECT slug, name FROM products`;
  console.log('\nProducts:');
  for (const p of products) {
    console.log(`  - ${p.slug}: ${p.name}`);
  }
  
  const categories = await sql`SELECT slug, name, product_id FROM categories`;
  console.log('\nCategories:');
  for (const c of categories) {
    console.log(`  - ${c.slug}: ${c.name} (product: ${c.product_id})`);
  }
}

check().catch(console.error);
