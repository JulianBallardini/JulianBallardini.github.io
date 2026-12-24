import type { MetadataRoute } from 'next';
import { SITE_META } from '@/content/i18n';
import { PROJECTS } from '@/content/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: SITE_META.domain,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 1
  };

  const caseEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${SITE_META.domain}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8
  }));

  return [homeEntry, ...caseEntries];
}
