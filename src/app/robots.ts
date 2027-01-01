import type { MetadataRoute } from 'next';
import { SITE } from '@/content';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || SITE.url).replace(/\/$/, '');

  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/products/', '/categories/', '/articles/', '/search', '/contact'],
      disallow: ['/api/', '/contact/confirmation', '/search?', '/_next/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
