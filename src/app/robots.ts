import type { MetadataRoute } from 'next';
import { RESTAURANT_INFO } from '@/data/restaurant';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${RESTAURANT_INFO.website}/sitemap.xml`,
  };
}
