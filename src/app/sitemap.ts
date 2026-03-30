import type { MetadataRoute } from 'next';

import { AppConfig } from '@/utils/AppConfig';
import { getAbsoluteUrl } from '@/utils/Helpers';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const publicPages = ['/', '/sign-in', '/sign-up'];

  return publicPages.map((pathname) => {
    const alternates = Object.fromEntries(
      AppConfig.locales.map(({ id }) => [id, getAbsoluteUrl(pathname, id)]),
    );

    return {
      url: getAbsoluteUrl(pathname),
      lastModified: now,
      changeFrequency: pathname === '/' ? 'daily' : 'weekly',
      priority: pathname === '/' ? 0.7 : 0.4,
      alternates: {
        languages: alternates,
      },
    };
  });
}
