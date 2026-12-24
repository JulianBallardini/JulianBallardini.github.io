import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { DICTIONARIES, isValidLocale, SITE_META, type Locale } from '@/content/i18n';
import { getProjectBySlug, PROJECTS } from '@/content/projects';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export function generateStaticParams(): Array<{ locale: Locale; slug: string }> {
  const locales: Locale[] = ['en', 'es'];
  return locales.flatMap((locale) =>
    PROJECTS.map((project) => ({
      locale,
      slug: project.slug
    }))
  );
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title[locale]} — ${SITE_META.name}`,
    description: project.summary[locale],
    alternates: {
      canonical: `${SITE_META.domain}/${locale}/work/${slug}`,
      languages: {
        en: `${SITE_META.domain}/en/work/${slug}`,
        es: `${SITE_META.domain}/es/work/${slug}`
      }
    }
  };
}

export default async function CaseStudyPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const dict = DICTIONARIES[locale];
  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div className="min-h-screen">
      <Navbar locale={locale} />

      <main className="mx-auto max-w-[960px] px-6 pb-20 pt-10">
        <Link
          href={`/${locale}#work`}
          className="font-code mb-8 inline-flex items-center gap-2 text-xs text-[var(--ink-sand)] transition-colors hover:text-[var(--accent-copper)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{dict.casePage.backToPortfolio}</span>
        </Link>

        <header className="mb-10">
          <span className="font-code mb-2 block text-xs tracking-wider text-[var(--accent-copper)]">
            {dict.casePage.kicker} · {project.category[locale]}
          </span>
          <h1 className="font-display mb-4 text-[clamp(2.1rem,4.5vw,3.4rem)] font-semibold leading-[1.05] text-[var(--ink-parchment)]">
            {project.title[locale]}
          </h1>
          <p className="max-w-[62ch] text-base leading-relaxed text-[var(--ink-sand)] sm:text-lg">
            {project.summary[locale]}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#5BA4E6] to-[#3B82D6] px-5 py-2.5 text-sm font-bold text-[#0B111A] transition-transform hover:-translate-y-0.5"
              >
                <span>{dict.casePage.liveButton}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-stone)] bg-[var(--surface-walnut)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-parchment)] transition-colors hover:border-[var(--accent-copper)]"
            >
              <Github className="h-4 w-4 text-[var(--accent-copper)]" />
              <span>{dict.casePage.repoButton}</span>
            </a>
          </div>
        </header>

        {/* Hero Cover Screenshot */}
        <div className="relative mb-10 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] shadow-[0_22px_48px_rgba(0,0,0,0.4)]">
          <Image
            src={project.coverImage}
            alt={project.title[locale]}
            fill
            priority
            className="object-cover object-top"
          />
        </div>

        {/* Problem / Architecture Tradeoff / Outcome Narrative */}
        <section className="mb-10 grid grid-cols-1 gap-6 rounded-3xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-6 sm:p-8 md:grid-cols-3">
          <div>
            <h2 className="font-code mb-2 text-xs text-[var(--ink-sand)]">
              {dict.casePage.problemTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-sand)]">
              {project.problem[locale]}
            </p>
          </div>

          <div className="border-l-2 border-[var(--accent-copper)] pl-4">
            <h2 className="font-code mb-2 text-xs text-[var(--accent-copper)]">
              {dict.casePage.tradeoffTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#DCE7F5]">
              {project.tradeoff[locale]}
            </p>
          </div>

          <div>
            <h2 className="font-code mb-2 text-xs text-[var(--ink-sand)]">
              {dict.casePage.outcomeTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-sand)]">
              {project.outcome[locale]}
            </p>
          </div>
        </section>

        {/* Stack */}
        <section className="mb-12 rounded-3xl border border-[var(--border-stone)] bg-[var(--surface-soft)] p-6">
          <h2 className="font-code mb-3 text-xs text-[var(--accent-copper)]">
            {dict.casePage.stackTitle}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-stone)] bg-[var(--surface-walnut)] px-3 py-1.5 text-xs font-medium text-[#C8D6E8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Screenshot Gallery */}
        <section className="mb-14">
          <h2 className="font-display mb-5 text-2xl font-semibold text-[var(--ink-parchment)]">
            {dict.casePage.galleryTitle}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {project.gallery.map((src, idx) => (
              <div
                key={src}
                className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border-stone)] bg-[var(--surface-walnut)]"
              >
                <Image
                  src={src}
                  alt={`${project.title[locale]} screenshot ${idx + 1}`}
                  fill
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Other Case Studies */}
        <section className="border-t border-[var(--border-stone)] pt-10">
          <h2 className="font-code mb-5 text-xs text-[var(--accent-copper)]">
            {dict.casePage.nextCaseLabel}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/${locale}/work/${other.slug}`}
                className="group rounded-2xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-5 transition-colors hover:border-[var(--accent-copper)]"
              >
                <span className="font-code mb-1 block text-[11px] text-[var(--accent-copper)]">
                  {other.category[locale]}
                </span>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-parchment)] group-hover:text-[var(--accent-copper)]">
                    {other.title[locale]}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-[var(--accent-copper)]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
