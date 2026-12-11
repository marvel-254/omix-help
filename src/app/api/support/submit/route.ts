import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { supportRequests, products } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { generateReferenceNumber } from '@/lib/utils';

const maxFileSize = 10 * 1024 * 1024;
const allowedTypes = ['image/png', 'image/jpeg', 'application/pdf', 'text/plain'];

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const product = formData.get('product') as string;
    const category = formData.get('category') as string;
    const subject = formData.get('subject') as string;
    const description = formData.get('description') as string;
    const attachment = formData.get('attachment') as File | null;

    if (!name || !email || !category || !subject || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!['technical', 'account', 'billing', 'feature', 'bug', 'other'].includes(category)) {
      return NextResponse.json(
        { error: 'Invalid category' },
        { status: 400 }
      );
    }

    if (!email.includes('@') || !email.includes('.')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    let productId: string | null = null;
    if (product) {
      const productData = await db
        .select({ id: products.id })
        .from(products)
        .where(eq(products.slug, product))
        .limit(1);
      if (productData.length > 0) {
        productId = productData[0].id;
      }
    }

    let attachmentUrl: string | null = null;
    if (attachment && attachment.size > 0) {
      if (attachment.size > maxFileSize) {
        return NextResponse.json(
          { error: 'File too large (max 10MB)' },
          { status: 400 }
        );
      }
      if (!allowedTypes.includes(attachment.type)) {
        return NextResponse.json(
          { error: 'Invalid file type. Allowed: PNG, JPEG, PDF, TXT' },
          { status: 400 }
        );
      }

      // In production, upload to S3-compatible storage
      // For now, we'll store a placeholder
      attachmentUrl = `uploads/${Date.now()}-${attachment.name}`;
    }

    const referenceNumber = generateReferenceNumber();

    await db.insert(supportRequests).values({
      referenceNumber,
      name,
      email,
      productId,
      category: category as 'technical' | 'account' | 'billing' | 'feature' | 'bug' | 'other',
      subject,
      description,
      attachmentUrl,
      status: 'open',
    });

    return NextResponse.json({ referenceNumber });
  } catch (error) {
    console.error('Support submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}