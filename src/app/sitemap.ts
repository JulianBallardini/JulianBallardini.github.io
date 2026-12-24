import type { MetadataRoute } from 'next';
import { SITE_META, type Locale } from '@/content/i18n';
import { PROJECTS } from '@/content/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales: Locale[] = ['en', 'es'];
  const now = new Date();

  const homeEntries: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${SITE_META.domain}/${locale}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 1
  }));

  const caseEntries: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    PROJECTS.map((project) => ({
      url: `${SITE_META.domain}/${locale}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8
    }))
  );

  return [...homeEntries, ...caseEntries];
}
