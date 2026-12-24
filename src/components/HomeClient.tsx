'use client';

import { useLocale } from './LocaleProvider';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { ProjectFilmstrip } from './ProjectFilmstrip';
import { CopperSpineTimeline } from './CopperSpineTimeline';
import { Footer } from './Footer';

export function HomeClient() {
  const { locale } = useLocale();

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
