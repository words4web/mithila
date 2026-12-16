import type { MetadataRoute } from 'next';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { ROUTES } from '@/constants/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Object.values(ROUTES);
  return routes.map((route) => ({
    url: `${RESTAURANT_INFO.website}${route === ROUTES.HOME ? '' : route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === ROUTES.HOME ? 1 : 0.8,
  }));
}
