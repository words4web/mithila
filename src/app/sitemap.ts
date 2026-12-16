import type { MetadataRoute } from "next";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { ROUTES } from "@/constants/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Object.values(ROUTES);
  return routes.map((route) => {
    const suffix = route === ROUTES.HOME ? "" : route;
    const enUrl = `${RESTAURANT_INFO.website}/en${suffix}`;
    return {
      url: enUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: route === ROUTES.HOME ? 1 : 0.8,
      alternates: {
        languages: {
          en: enUrl,
          ja: `${RESTAURANT_INFO.website}/ja${suffix}`,
          hi: `${RESTAURANT_INFO.website}/hi${suffix}`,
        },
      },
    };
  });
}
