import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_META } from '@/content/i18n';
import { getProjectBySlug, PROJECTS } from '@/content/projects';
import { CaseStudyClient } from '@/components/CaseStudyClient';

export function generateStaticParams(): Array<{ slug: string }> {
  return PROJECTS.map((project) => ({
    slug: project.slug
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title.en} — ${SITE_META.name}`,
    description: project.summary.en,
    alternates: {
      canonical: `${SITE_META.domain}/work/${slug}`
    }
  };
}

export default async function CaseStudyPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return <CaseStudyClient project={project} />;
}
