import type { MetadataRoute } from 'next';
import { SITE_META } from '@/content/i18n';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: `${SITE_META.domain}/sitemap.xml`
  };
}
