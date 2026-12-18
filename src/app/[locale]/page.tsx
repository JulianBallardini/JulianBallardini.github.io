import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DICTIONARIES, isValidLocale, SITE_META, type Locale } from '@/content/i18n';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProjectFilmstrip } from '@/components/ProjectFilmstrip';
import { CopperSpineTimeline } from '@/components/CopperSpineTimeline';
import { Footer } from '@/components/Footer';

export function generateStaticParams(): Array<{ locale: Locale }> {
  return [{ locale: 'en' }, { locale: 'es' }];
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = DICTIONARIES[locale];

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `${SITE_META.domain}/${locale}`,
      languages: {
        en: `${SITE_META.domain}/en`,
        es: `${SITE_META.domain}/es`
      }
    }
  };
}

export default async function LocalizedHomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Navbar locale={locale} />
      <main>
        <Hero locale={locale} />
        <ProjectFilmstrip locale={locale} />
        <CopperSpineTimeline locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
