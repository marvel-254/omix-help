import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://help.omixsystems.store';

  return {
    rules: {
      userAgent: '*',
      allow: [
        '/',
        '/products/',
        '/categories/',
        '/articles/',
        '/search',
        '/contact',
      ],
      disallow: [
        '/admin/',
        '/api/',
        '/contact/confirmation',
        '/search?',
        '/_next/',
        '/static/',
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}