import type { MetadataRoute } from 'next';

import { getAbsoluteUrl, getBaseUrl } from '@/utils/Helpers';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    host: getBaseUrl(),
    sitemap: getAbsoluteUrl('/sitemap.xml'),
  };
}
