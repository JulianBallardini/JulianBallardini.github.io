'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ChevronDown, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { DICTIONARIES, SITE_META, type Locale } from '@/content/i18n';

interface HeroProps {
  locale: Locale;
}

function ScrollCue({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="group inline-flex flex-col items-center gap-1.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-parchment)]"
    >
      <span className="flex h-7 w-[18px] justify-center rounded-full border border-[var(--border-stone-hover)] pt-1.5 transition-colors group-hover:border-[var(--accent-copper)]">
        <span
          aria-hidden="true"
          className="animate-scroll-wheel h-1.5 w-1 rounded-full bg-[var(--accent-copper)]"
        />
      </span>
      <span className="font-code text-[10px] uppercase tracking-[0.18em]">
        {label}
      </span>
      <ChevronDown
        aria-hidden="true"
        className="animate-scroll-chevron -mt-1 h-3.5 w-3.5 text-[var(--accent-copper)]"
      />
    </Link>
  );
}

export function Hero({ locale }: HeroProps) {
  const dict = DICTIONARIES[locale];
  const titles = dict.hero.rotatingTitles;
  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [titles.length]);

  const currentRole = titles[titleIdx] ?? titles[0];
  const steadyAvailability = dict.hero.availability;

  return (
    <section
      id="top"
      className="relative mx-auto flex max-w-[1200px] scroll-mt-24 flex-col px-6 md:min-h-[calc(100svh-var(--navbar-height))] md:justify-between md:pb-5 md:pt-8 lg:pb-6 lg:pt-10"
    >
      <div className="grid w-full grid-cols-1 items-center md:my-auto md:grid-cols-12 md:gap-10 lg:gap-14">
        {/* Left Column: Positioning, Animated Role Block & Actions */}
        <div className="flex min-h-[calc(100svh-var(--navbar-height))] flex-col justify-between py-6 md:col-span-7 md:min-h-0 md:justify-center md:py-0">
          <div className="my-auto flex flex-col items-center gap-5 text-center md:my-0 md:items-start md:text-left lg:gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#7CA982]/40 bg-[#7CA982]/15 px-3.5 py-1.5 text-xs font-semibold text-[#9EC9A3] lg:px-4 lg:py-2 lg:text-sm">
            <span className="h-2 w-2 rounded-full bg-[var(--status-sage)] lg:h-2.5 lg:w-2.5" aria-hidden="true" />
            <span>{steadyAvailability}</span>
          </span>

          <div className="space-y-2.5">
            <p className="font-code text-xs uppercase tracking-[0.14em] text-[var(--accent-copper)] lg:text-sm">
              {dict.hero.greeting}
            </p>
            <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.75rem)] font-semibold leading-[1.03] text-[var(--ink-parchment)]">
              {SITE_META.name}
            </h1>

            {/* Editorial Rotating Typography Block */}
            <div className="pt-1">
              <div className="min-h-[2.3rem] overflow-hidden sm:min-h-[2.6rem] lg:min-h-[3.1rem]">
                <p
                  key={`${locale}-${titleIdx}`}
                  aria-live="polite"
                  className="font-display animate-role-reveal text-[clamp(1.35rem,2.7vw,2.1rem)] italic leading-snug text-[var(--accent-copper)]"
                >
                  {currentRole}
                </p>
              </div>

              {/* Interactive Progress Dashes */}
              <div
                className="mt-2 flex items-center justify-center gap-2 md:justify-start lg:mt-3"
                role="group"
                aria-label="Highlight statements"
              >
                {titles.map((label, idx) => {
                  const isActive = idx === titleIdx;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setTitleIdx(idx)}
                      aria-label={label}
                      aria-pressed={isActive}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-7 bg-[var(--accent-copper)]'
                          : 'w-2.5 bg-[var(--border-stone)] hover:bg-[var(--ink-sand)]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <p className="max-w-[56ch] text-base leading-[1.7] text-[var(--ink-sand)] md:text-[1.1rem] xl:text-[1.18rem]">
            {dict.hero.lead}
          </p>

          <div className="mt-1 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#5BA4E6] to-[#3B82D6] px-5 py-3 text-sm font-bold text-[#0B111A] shadow-[0_10px_26px_rgba(91,164,230,0.25)] transition-transform hover:-translate-y-0.5 lg:px-6 lg:py-3.5 lg:text-[0.95rem]"
            >
              <span>{dict.hero.projectsCta}</span>
              <ArrowDown className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
            </Link>

            <a
              href={SITE_META.cvUrl[locale]}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-stone)] bg-[var(--surface-walnut)] px-5 py-3 text-sm font-semibold text-[var(--ink-parchment)] transition-colors hover:border-[var(--accent-copper)] lg:px-6 lg:py-3.5 lg:text-[0.95rem]"
            >
              <FileDown className="h-4 w-4 text-[var(--accent-copper)] lg:h-[18px] lg:w-[18px]" />
              <span>{dict.hero.cvCta}</span>
            </a>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-stone)] bg-[var(--surface-soft)] px-5 py-3 text-sm font-semibold text-[var(--ink-parchment)] transition-colors hover:border-[var(--accent-copper)] lg:px-6 lg:py-3.5 lg:text-[0.95rem]"
            >
              <Mail className="h-4 w-4 text-[var(--accent-copper)] lg:h-[18px] lg:w-[18px]" />
              <span>{dict.hero.contactCta}</span>
            </Link>
          </div>

          <div className="flex items-center gap-4 pt-1 text-sm text-[var(--ink-sand)] lg:text-[0.95rem]">
            <a
              href={SITE_META.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-copper)]"
            >
              <Github className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true" className="text-[var(--border-stone)]">
              •
            </span>
            <a
              href={SITE_META.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-copper)]"
            >
              <Linkedin className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
              <span>LinkedIn</span>
            </a>
          </div>
          </div>

          {/* Mobile-only Scroll Indicator */}
          <div className="flex justify-center pb-1 pt-5 md:hidden">
            <ScrollCue href="/#portrait" label={dict.hero.scrollCue} />
          </div>
        </div>

        {/* Right Column: Editorial 3:4 Portrait Card */}
        <div
          id="portrait"
          className="mx-auto w-full max-w-[330px] scroll-mt-24 pb-12 pt-8 md:col-span-5 md:max-w-[360px] md:py-0 lg:max-w-[395px] xl:max-w-[435px]"
        >
          <div className="relative rounded-[32px] bg-[radial-gradient(circle_at_50%_20%,rgba(91,164,230,0.22)_0%,transparent_72%)] p-1.5">
            <figure className="overflow-hidden rounded-[28px] border border-[#5BA4E6]/55 bg-[var(--surface-walnut)] p-2.5 shadow-[0_24px_54px_rgba(0,0,0,0.48)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[var(--surface-soft)]">
                <Image
                  src="/assets/portrait.jpg"
                  alt={SITE_META.name}
                  fill
                  priority
                  className="object-cover object-[center_20%]"
                />

                <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#0B111A]/78 px-3.5 py-2.5 text-left backdrop-blur-md lg:px-4 lg:py-3">
                  <span className="font-code text-[11px] font-medium text-[#EEF4FB] lg:text-xs">
                    Santa Fe, AR · UTC-3
                  </span>
                  <span className="font-code text-[11px] font-semibold text-[#5BA4E6] lg:text-xs">
                    UTN FRSF
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Desktop-only Scroll Indicator */}
      <div className="hidden justify-center pt-5 md:flex">
        <ScrollCue href="/#work" label={dict.hero.scrollCue} />
      </div>
    </section>
  );
}
