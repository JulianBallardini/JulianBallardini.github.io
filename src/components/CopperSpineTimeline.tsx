import Link from 'next/link';
import { ArrowRight, Briefcase, CheckCircle2, ExternalLink, FileDown, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { DICTIONARIES, SITE_META, type Locale } from '@/content/i18n';
import { PROJECTS } from '@/content/projects';
import { AcademicSection } from './AcademicSection';

interface CopperSpineTimelineProps {
  locale: Locale;
}

function MilestoneDot() {
  return (
    <span
      aria-hidden="true"
      className="absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-[3px] border-[#0B111A] bg-[var(--accent-copper)] shadow-[0_0_0_2px_#5BA4E6] sm:-left-[47px]"
    />
  );
}

export function CopperSpineTimeline({ locale }: CopperSpineTimelineProps) {
  const dict = DICTIONARIES[locale];
  const featured = PROJECTS[0];

  return (
    <section className="mx-auto max-w-[920px] px-6 pb-20 pt-4">
      <div className="relative flex flex-col gap-9 border-l-2 border-[var(--accent-copper)] pl-6 sm:pl-10">
        {/* 01 · About Me & 6 Services */}
        <article id="about" className="relative scroll-mt-24">
          <MilestoneDot />
          <div className="rounded-3xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-6 shadow-[0_18px_36px_rgba(0,0,0,0.28)] sm:p-8">
            <span className="font-code mb-1.5 block text-xs tracking-wider text-[var(--accent-copper)]">
              {dict.timeline.aboutKicker}
            </span>
            <h2 className="font-display mb-3 text-2xl font-semibold text-[var(--ink-parchment)] sm:text-[1.85rem]">
              {dict.timeline.aboutTitle}
            </h2>
            <p className="text-[0.97rem] leading-relaxed text-[var(--ink-sand)]">
              {dict.timeline.aboutBio}
            </p>

            <div className="mt-5 rounded-2xl border border-[var(--accent-copper)]/35 bg-[var(--surface-soft)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-code inline-flex items-center gap-1.5 text-[11px] tracking-wider text-[var(--accent-copper)]">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{dict.timeline.aboutInternship.kicker}</span>
                </span>
                <span className="font-code inline-flex items-center gap-1.5 rounded-full border border-[#7CA982]/40 bg-[#7CA982]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#9EC9A3]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-sage)]" aria-hidden="true" />
                  <span>{dict.timeline.aboutInternship.period}</span>
                </span>
              </div>

              <h3 className="font-display mt-2.5 text-lg font-semibold text-[var(--ink-parchment)] sm:text-xl">
                {dict.timeline.aboutInternship.role}
              </h3>

              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--ink-sand)]">
                <a
                  href={SITE_META.cajaIngenierosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-copper)] underline decoration-[var(--accent-copper)]/40 underline-offset-4 transition-colors hover:decoration-[var(--accent-copper)]"
                >
                  <span>{dict.timeline.aboutInternship.organization}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
                <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                <span>{dict.timeline.aboutInternship.department}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-sand)]">
                {dict.timeline.aboutInternship.summary}
              </p>

              <ul className="mt-3.5 space-y-2">
                {dict.timeline.aboutInternship.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-parchment)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-copper)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-[var(--border-stone)] pt-5">
              <h3 className="font-code mb-3 text-xs tracking-wider text-[var(--accent-copper)]">
                {dict.timeline.servicesTitle}
              </h3>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {dict.timeline.services.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-parchment)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-sage)]" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* 02 · Academic Degree (Full 5-Year UTN Curriculum) */}
        <article id="academic" className="relative scroll-mt-24">
          <MilestoneDot />
          <div className="rounded-3xl border border-[var(--border-stone)] bg-[var(--surface-soft)] p-6 shadow-[0_18px_36px_rgba(0,0,0,0.28)] sm:p-8">
            <AcademicSection locale={locale} />
          </div>
        </article>

        {/* 03 · Featured Case Study */}
        <article id="case-study" className="relative scroll-mt-24">
          <MilestoneDot />
          <div className="rounded-3xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-6 shadow-[0_18px_36px_rgba(0,0,0,0.28)] sm:p-8">
            <span className="font-code mb-1.5 block text-xs tracking-wider text-[var(--accent-copper)]">
              {dict.timeline.caseKicker}
            </span>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-parchment)] sm:text-[1.85rem]">
              {dict.timeline.caseTitle}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div>
                <h3 className="font-code mb-1.5 text-xs text-[var(--ink-sand)]">
                  {dict.timeline.problemLabel}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-sand)]">
                  {featured.problem[locale]}
                </p>
              </div>

              <div className="border-l-2 border-[var(--accent-copper)] pl-4">
                <h3 className="font-code mb-1.5 text-xs text-[var(--accent-copper)]">
                  {dict.timeline.tradeoffLabel}
                </h3>
                <p className="text-sm leading-relaxed text-[#DCE7F5]">
                  {featured.tradeoff[locale]}
                </p>
              </div>

              <div>
                <h3 className="font-code mb-1.5 text-xs text-[var(--ink-sand)]">
                  {dict.timeline.outcomeLabel}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-sand)]">
                  {featured.outcome[locale]}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border-stone)] pt-4">
              <Link
                href={`/work/${featured.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent-copper)] hover:underline"
              >
                <span>{dict.timeline.caseCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>

        {/* 04 · Skills / Experience Matrix (All 5 Categories) */}
        <article id="experience" className="relative scroll-mt-24">
          <MilestoneDot />
          <div className="rounded-3xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-6 shadow-[0_18px_36px_rgba(0,0,0,0.28)] sm:p-8">
            <span className="font-code mb-1.5 block text-xs tracking-wider text-[var(--accent-copper)]">
              {dict.timeline.skillsKicker}
            </span>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-parchment)] sm:text-[1.75rem]">
              {dict.timeline.skillsTitle}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dict.timeline.skillCategories.map((category) => (
                <div
                  key={category.name}
                  className="rounded-2xl border border-[var(--border-stone)] bg-[var(--surface-soft)] p-4"
                >
                  <span className="font-code mb-3 block text-xs text-[var(--accent-copper)]">
                    {category.name}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[var(--border-stone)] bg-[var(--surface-walnut)] px-2.5 py-1 text-xs font-medium text-[#C8D6E8]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* 05 · Contact & Social Links */}
        <article id="contact" className="relative scroll-mt-24">
          <MilestoneDot />
          <div className="relative overflow-hidden rounded-[26px] border border-[#5BA4E6]/30 bg-gradient-to-br from-[#132033] via-[#101A29] to-[#0D1522] p-7 text-[var(--ink-parchment)] shadow-[0_22px_48px_rgba(0,0,0,0.42)] sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#5BA4E6]/10 blur-3xl"
            />

            <div className="relative flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <span className="font-code mb-1.5 block text-xs uppercase tracking-wider text-[var(--accent-copper)]">
                    05 · {dict.timeline.contactTitle}
                  </span>
                  <h2 className="font-display mb-1.5 text-[clamp(1.7rem,3vw,2.35rem)] font-semibold text-[var(--ink-parchment)]">
                    {dict.timeline.contactTitle}
                  </h2>
                  <p className="max-w-[52ch] text-sm leading-relaxed text-[var(--ink-sand)] sm:text-base">
                    {dict.timeline.contactText}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#5BA4E6] to-[#3B82D6] px-5 py-3 text-sm font-bold text-[#0B111A] shadow-[0_10px_24px_rgba(91,164,230,0.22)] transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{dict.timeline.emailButton}</span>
                  </a>

                  <a
                    href={SITE_META.cvUrl[locale]}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-stone-hover)] bg-[#0B111A]/60 px-5 py-3 text-sm font-semibold text-[var(--ink-parchment)] transition-colors hover:border-[var(--accent-copper)] hover:text-[var(--accent-copper)]"
                  >
                    <FileDown className="h-4 w-4 text-[var(--accent-copper)]" />
                    <span>{dict.timeline.cvButton}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-[var(--border-stone)] pt-4 text-sm font-semibold text-[var(--ink-sand)]">
                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-copper)]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-copper)]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={SITE_META.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-copper)]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
