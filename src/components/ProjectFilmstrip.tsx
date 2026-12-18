'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X
} from 'lucide-react';
import { DICTIONARIES, type Locale } from '@/content/i18n';
import { PROJECTS } from '@/content/projects';

interface ProjectFilmstripProps {
  locale: Locale;
}

export function ProjectFilmstrip({ locale }: ProjectFilmstripProps) {
  const dict = DICTIONARIES[locale];
  const trackRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const stopsRef = useRef<number[]>([0]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(PROJECTS.length > 1);
  const [visibleCount, setVisibleCount] = useState<1 | 2>(2);
  const [activeStop, setActiveStop] = useState(0);

  // Per-project screenshot carousel state
  const [shotIndices, setShotIndices] = useState<Record<string, number>>({});

  // Lightbox modal state
  const [lightbox, setLightbox] = useState<{ slug: string; index: number } | null>(null);

  const stopCount = Math.max(1, PROJECTS.length - visibleCount + 1);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    const cards = Array.from(inner.children) as HTMLElement[];
    const firstCard = cards[0];
    if (!firstCard) return;

    const threshold = 4;
    const cardWidth = firstCard.offsetWidth;
    const step =
      cards.length > 1
        ? cards[1].getBoundingClientRect().left - firstCard.getBoundingClientRect().left
        : cardWidth + 24;
    const viewportWidth = el.clientWidth;
    const maxScroll = Math.max(0, el.scrollWidth - viewportWidth);

    const nextVisibleCount: 1 | 2 = cardWidth * 2 < viewportWidth ? 2 : 1;
    const nextStopCount = Math.max(1, cards.length - nextVisibleCount + 1);

    const stops = Array.from({ length: nextStopCount }, (_, idx) => {
      if (idx === 0) return 0;
      if (idx === nextStopCount - 1) return maxScroll;
      return Math.max(0, Math.min(maxScroll, Math.round(idx * step)));
    });
    stopsRef.current = stops;
    setVisibleCount(nextVisibleCount);
    setCanScrollLeft(el.scrollLeft > threshold);
    setCanScrollRight(maxScroll - el.scrollLeft > threshold);

    let closestStop = 0;
    let minDistance = Infinity;
    stops.forEach((pos, idx) => {
      const distance = Math.abs(pos - el.scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestStop = idx;
      }
    });
    setActiveStop(closestStop);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    updateScrollState();
    window.addEventListener('resize', updateScrollState);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && el) {
      observer = new ResizeObserver(updateScrollState);
      observer.observe(el);
    }

    return () => {
      window.removeEventListener('resize', updateScrollState);
      observer?.disconnect();
    };
  }, [updateScrollState]);

  const scrollToStop = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const stops = stopsRef.current;
    const clamped = Math.max(0, Math.min(stops.length - 1, idx));
    const target = stops[clamped] ?? 0;
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const scrollByStop = (delta: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const stops = stopsRef.current;
    if (stops.length === 0) return;
    const current = el.scrollLeft;
    const target =
      delta === 1
        ? stops.find((pos) => pos > current + 8) ?? stops[stops.length - 1]
        : [...stops].reverse().find((pos) => pos < current - 8) ?? stops[0];
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const clampedStop = Math.min(activeStop, stopCount - 1);
  const firstVisible = clampedStop + 1;
  const lastVisible = Math.min(PROJECTS.length, clampedStop + visibleCount);
  const rangeLabel =
    visibleCount > 1 && lastVisible > firstVisible
      ? `${firstVisible}–${lastVisible} / ${PROJECTS.length}`
      : `${firstVisible} / ${PROJECTS.length}`;

  const getShotIndex = (slug: string) => shotIndices[slug] ?? 0;

  const stepShot = (slug: string, total: number, delta: -1 | 1) => {
    setShotIndices((prev) => {
      const current = prev[slug] ?? 0;
      const next = (current + delta + total) % total;
      return { ...prev, [slug]: next };
    });
  };

  const stepLightbox = useCallback((delta: -1 | 1) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const proj = PROJECTS.find((p) => p.slug === prev.slug);
      if (!proj) return null;
      const nextIdx = (prev.index + delta + proj.gallery.length) % proj.gallery.length;
      return { slug: prev.slug, index: nextIdx };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        stepLightbox(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, stepLightbox]);

  const activeLightboxProject = lightbox
    ? PROJECTS.find((p) => p.slug === lightbox.slug)
    : undefined;

  return (
    <section id="work" className="pb-14 pt-4">
      <div className="mx-auto mb-6 flex max-w-[1200px] flex-wrap items-end justify-between gap-4 px-6">
        <div>
          <span className="font-code mb-1.5 block text-xs tracking-wider text-[var(--accent-copper)]">
            {dict.filmstrip.kicker}
          </span>
          <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-semibold text-[var(--ink-parchment)]">
            {dict.filmstrip.heading}
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-code min-w-[60px] text-center text-xs text-[var(--ink-sand)]">
            {rangeLabel}
          </span>
          <button
            type="button"
            onClick={() => scrollByStop(-1)}
            disabled={!canScrollLeft}
            aria-label={dict.filmstrip.prevLabel}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border-stone)] bg-[var(--surface-walnut)] text-[var(--ink-parchment)] transition-colors hover:border-[var(--accent-copper)] hover:text-[var(--accent-copper)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--border-stone)] disabled:hover:text-[var(--ink-parchment)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStop(1)}
            disabled={!canScrollRight}
            aria-label={dict.filmstrip.nextLabel}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border-stone)] bg-[var(--surface-walnut)] text-[var(--ink-parchment)] transition-colors hover:border-[var(--accent-copper)] hover:text-[var(--accent-copper)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--border-stone)] disabled:hover:text-[var(--ink-parchment)]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Filmstrip with Permanent CSS Aperture Mask */}
      <div
        className="filmstrip-mask mx-auto w-full max-w-[1392px]"
        role="region"
        aria-label={dict.filmstrip.heading}
      >
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="filmstrip-scroll overflow-x-auto scroll-smooth pb-5 pt-1"
        >
          <div ref={innerRef} className="flex w-max gap-[var(--gap)] px-[var(--fade)]">
            {PROJECTS.map((project) => {
              const shotIdx = getShotIndex(project.slug);
              const currentShot = project.gallery[shotIdx] ?? project.coverImage;

              return (
                <article
                  key={project.slug}
                  className="filmstrip-card flex shrink-0 flex-col justify-between gap-5 rounded-[26px] border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-6 shadow-[0_20px_42px_rgba(0,0,0,0.3)] transition-colors hover:border-[var(--accent-copper)]/65"
                >
              <div>
                {/* Interactive Screenshot Frame */}
                <div className="group relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-stone)] bg-[var(--surface-soft)]">
                  <button
                    type="button"
                    onClick={() => setLightbox({ slug: project.slug, index: shotIdx })}
                    aria-label={`${project.title[locale]} — open screenshot preview`}
                    className="relative h-full w-full cursor-zoom-in"
                  >
                    <Image
                      src={currentShot}
                      alt={`${project.title[locale]} screenshot ${shotIdx + 1}`}
                      fill
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Corner Lightbox Icon */}
                  <button
                    type="button"
                    onClick={() => setLightbox({ slug: project.slug, index: shotIdx })}
                    aria-label="Fullscreen preview"
                    className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-[#171311]/75 text-[#F4EDE3] backdrop-blur-sm transition-colors hover:border-[var(--accent-copper)] hover:text-[var(--accent-copper)]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>

                  {/* Mini Carousel Controls */}
                  {project.gallery.length > 1 && (
                    <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => stepShot(project.slug, project.gallery.length, -1)}
                        aria-label={dict.filmstrip.prevShot}
                        className="grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-[#171311]/80 text-[#F4EDE3] backdrop-blur-sm hover:border-[var(--accent-copper)]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <span className="font-code rounded-full border border-white/15 bg-[#171311]/80 px-2.5 py-0.5 text-[11px] text-[#F4EDE3] backdrop-blur-sm">
                        {shotIdx + 1} / {project.gallery.length}
                      </span>

                      <button
                        type="button"
                        onClick={() => stepShot(project.slug, project.gallery.length, 1)}
                        aria-label={dict.filmstrip.nextShot}
                        className="grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-[#171311]/80 text-[#F4EDE3] backdrop-blur-sm hover:border-[var(--accent-copper)]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <span className="font-code mb-1.5 block text-[11px] tracking-wider text-[var(--accent-copper)]">
                  {project.category[locale]}
                </span>
                <h3 className="font-display mb-2 text-2xl font-semibold text-[var(--ink-parchment)]">
                  <Link
                    href={`/${locale}/work/${project.slug}`}
                    className="transition-colors hover:text-[var(--accent-copper)]"
                  >
                    {project.title[locale]}
                  </Link>
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[var(--ink-sand)]">
                  {project.summary[locale]}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-stone)] bg-[var(--surface-soft)] px-2.5 py-1 text-xs font-medium text-[#D6CCC0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-[var(--border-stone)] pt-4 text-sm font-bold">
                <Link
                  href={`/${locale}/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-[var(--accent-copper)] hover:underline"
                >
                  <span>{dict.filmstrip.readCaseStudy}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink-parchment)] hover:text-[var(--accent-copper)]"
                  >
                    <span>{dict.filmstrip.liveDemo}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-sand)] hover:text-[var(--ink-parchment)]"
                >
                  <span>{dict.filmstrip.repository}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
            );
          })}
          </div>
        </div>
      </div>

      {/* Clickable Project Pill Indicators */}
      <div className="mx-auto mt-6 flex max-w-[1200px] items-center justify-center gap-2 px-6" role="group" aria-label="Project slides">
        {Array.from({ length: stopCount }, (_, idx) => {
          const isCurrent = clampedStop === idx;
          const startNum = idx + 1;
          const endNum = Math.min(PROJECTS.length, idx + visibleCount);
          const label =
            visibleCount > 1 && endNum > startNum
              ? `${startNum}–${endNum} / ${PROJECTS.length}`
              : `${startNum} / ${PROJECTS.length}`;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToStop(idx)}
              aria-label={label}
              aria-pressed={isCurrent}
              className={`h-2 rounded-full transition-all ${
                isCurrent
                  ? 'w-8 bg-[var(--accent-copper)]'
                  : 'w-2.5 bg-[var(--border-stone)] hover:bg-[var(--ink-sand)]'
              }`}
            />
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightbox && activeLightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxProject.title[locale]}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col gap-3 rounded-3xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-1">
              <div>
                <span className="font-code text-xs text-[var(--accent-copper)]">
                  {activeLightboxProject.title[locale]} · {lightbox.index + 1} /{' '}
                  {activeLightboxProject.gallery.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label={dict.filmstrip.closeLightbox}
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border-stone)] bg-[var(--surface-soft)] text-[var(--ink-parchment)] hover:border-[var(--accent-copper)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-stone)] bg-[#120F0D]">
              <Image
                src={
                  activeLightboxProject.gallery[lightbox.index] ??
                  activeLightboxProject.coverImage
                }
                alt={`${activeLightboxProject.title[locale]} preview ${lightbox.index + 1}`}
                fill
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-stone)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold text-[var(--ink-parchment)] hover:border-[var(--accent-copper)]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{dict.filmstrip.prevShot}</span>
              </button>

              <button
                type="button"
                onClick={() => stepLightbox(1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-stone)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold text-[var(--ink-parchment)] hover:border-[var(--accent-copper)]"
              >
                <span>{dict.filmstrip.nextShot}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
