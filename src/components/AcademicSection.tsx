'use client';

import { useState } from 'react';
import { CheckCircle2, Circle, Clock, GraduationCap } from 'lucide-react';
import {
  ACADEMIC_GPA,
  ACADEMIC_YEARS,
  APPROVED_COURSES,
  APPROVED_PERCENTAGE,
  IN_PROGRESS_COURSES,
  IN_PROGRESS_PERCENTAGE,
  PROGRESS_PERCENTAGE,
  TOTAL_COURSES,
  type CourseStatus
} from '@/content/academic';
import { DICTIONARIES, type Locale } from '@/content/i18n';

interface AcademicSectionProps {
  locale: Locale;
}

export function AcademicSection({ locale }: AcademicSectionProps) {
  const dict = DICTIONARIES[locale];
  const [selectedYear, setSelectedYear] = useState<number | 'all'>(3);

  const visibleYears =
    selectedYear === 'all'
      ? ACADEMIC_YEARS
      : ACADEMIC_YEARS.filter((y) => y.year === selectedYear);

  const statusMeta: Record<
    CourseStatus,
    { badge: string; label: string; Icon: typeof CheckCircle2; iconColor: string }
  > = {
    approved: {
      badge: 'border-[#7CA982]/40 bg-[#7CA982]/15 text-[#9EC9A3]',
      label: dict.timeline.academicApproved,
      Icon: CheckCircle2,
      iconColor: 'text-[#7CA982]'
    },
    'in-progress': {
      badge: 'border-[#D98245]/45 bg-[#D98245]/15 text-[#F0A875]',
      label: dict.timeline.academicInProgress,
      Icon: Clock,
      iconColor: 'text-[#D98245]'
    },
    pending: {
      badge: 'border-[var(--border-stone)] bg-[var(--surface-walnut)] text-[var(--ink-muted)]',
      label: dict.timeline.academicPending,
      Icon: Circle,
      iconColor: 'text-[var(--ink-muted)]'
    }
  };

  const pendingCourses = TOTAL_COURSES - APPROVED_COURSES - IN_PROGRESS_COURSES;
  const formattedGpa =
    locale === 'es'
      ? ACADEMIC_GPA.withoutFails.toFixed(2).replace('.', ',')
      : ACADEMIC_GPA.withoutFails.toFixed(2);

  return (
    <div>
      {/* Header + 4-KPI Summary Strip */}
      <div className="flex flex-col gap-5">
        <div>
          <span className="font-code mb-1.5 inline-flex items-center gap-1.5 text-xs tracking-wider text-[var(--accent-copper)]">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>{dict.timeline.academicKicker}</span>
          </span>
          <h2 className="font-display mb-1 text-2xl font-semibold text-[var(--ink-parchment)] sm:text-[1.85rem]">
            {dict.timeline.academicTitle}
          </h2>
          <p className="text-sm text-[var(--ink-sand)]">
            {dict.timeline.academicInstitution} · {dict.timeline.academicLocation}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#7CA982]/35 bg-[#7CA982]/10 px-3.5 py-2.5">
            <div className="font-code text-lg font-bold text-[#9EC9A3]">
              {APPROVED_COURSES}
              <span className="text-xs font-normal text-[#9EC9A3]/70">/{TOTAL_COURSES}</span>
            </div>
            <div className="font-code text-[10px] uppercase tracking-wider text-[#9EC9A3]/85">
              {dict.timeline.academicApproved}
            </div>
          </div>

          <div className="rounded-2xl border border-[#D98245]/40 bg-[#D98245]/10 px-3.5 py-2.5">
            <div className="font-code text-lg font-bold text-[#F0A875]">
              {IN_PROGRESS_COURSES}
            </div>
            <div className="font-code text-[10px] uppercase tracking-wider text-[#F0A875]/85">
              {dict.timeline.academicInProgress}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] px-3.5 py-2.5">
            <div className="font-code text-lg font-bold text-[var(--ink-parchment)]">
              {PROGRESS_PERCENTAGE}%
            </div>
            <div className="font-code text-[10px] uppercase tracking-wider text-[var(--ink-sand)]">
              {dict.timeline.academicProgressLabel}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--accent-copper)]/40 bg-[var(--surface-walnut)] px-3.5 py-2.5">
            <div className="font-code text-lg font-bold text-[var(--accent-copper)]">
              {formattedGpa}
              <span className="text-xs font-normal text-[var(--ink-sand)]/70">
                /{ACADEMIC_GPA.scale}
              </span>
            </div>
            <div className="font-code text-[10px] uppercase tracking-wider text-[var(--ink-sand)]">
              {dict.timeline.academicGpaLabel}
            </div>
          </div>
        </div>
      </div>

      {/* Dual-Segment Progress Bar + Legend + Milestone Ticks */}
      <div className="mt-6 rounded-2xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-4">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-code flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#9EC9A3]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7CA982]" aria-hidden="true" />
              {APPROVED_COURSES} {dict.timeline.academicApproved} ({APPROVED_PERCENTAGE}%)
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#F0A875]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D98245]" aria-hidden="true" />
              {IN_PROGRESS_COURSES} {dict.timeline.academicInProgress} ({IN_PROGRESS_PERCENTAGE}%)
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3E352F]" aria-hidden="true" />
              {pendingCourses} {dict.timeline.academicPending}
            </span>
          </div>
        </div>

        <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#362E29]">
          <div
            className="h-full bg-[#7CA982] transition-all duration-300"
            style={{ width: `${APPROVED_PERCENTAGE}%` }}
            title={`${APPROVED_COURSES} ${dict.timeline.academicApproved}`}
          />
          <div
            className="h-full bg-[#D98245] transition-all duration-300"
            style={{ width: `${IN_PROGRESS_PERCENTAGE}%` }}
            title={`${IN_PROGRESS_COURSES} ${dict.timeline.academicInProgress}`}
          />
        </div>

        <div className="font-code mt-1.5 flex justify-between text-[10px] text-[var(--ink-muted)]">
          <span>0%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>
      </div>

      {/* 5 Interactive Year Summary Cards + All Years Toggle */}
      <div className="mt-5 flex items-center justify-between gap-2">
        <span className="font-code text-[11px] uppercase tracking-wider text-[var(--ink-sand)]">
          {dict.timeline.academicYearPrefix} 1–5
        </span>
        <button
          type="button"
          onClick={() => setSelectedYear('all')}
          aria-pressed={selectedYear === 'all'}
          className={`font-code rounded-full border px-3 py-1 text-xs transition-colors ${
            selectedYear === 'all'
              ? 'border-[var(--accent-copper)] bg-[var(--accent-copper)] font-bold text-[#171311]'
              : 'border-[var(--border-stone)] bg-[var(--surface-walnut)] text-[var(--ink-sand)] hover:border-[var(--accent-copper)]'
          }`}
        >
          {dict.timeline.academicAllYears}
        </button>
      </div>

      <div
        role="group"
        aria-label={dict.timeline.academicTitle}
        className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
      >
        {ACADEMIC_YEARS.map((y) => {
          const total = y.courses.length;
          const approved = y.courses.filter((c) => c.status === 'approved').length;
          const inProg = y.courses.filter((c) => c.status === 'in-progress').length;
          const isComplete = approved === total;
          const isSelected = selectedYear === y.year;
          const approvedPct = Math.round((approved / total) * 100);
          const inProgPct = Math.round((inProg / total) * 100);

          return (
            <button
              key={y.year}
              type="button"
              onClick={() => setSelectedYear(y.year)}
              aria-pressed={isSelected}
              className={`flex flex-col justify-between gap-2 rounded-2xl border p-3 text-left transition-all ${
                isSelected
                  ? 'border-[var(--accent-copper)] bg-[#2B231E] ring-1 ring-[var(--accent-copper)]'
                  : 'border-[var(--border-stone)] bg-[var(--surface-walnut)] hover:border-[var(--accent-copper)]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-code text-xs font-semibold text-[var(--ink-parchment)]">
                  {dict.timeline.academicYearPrefix} {y.year}
                </span>
                {isComplete && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#7CA982]" aria-hidden="true" />
                )}
              </div>

              <div>
                <div className="font-code mb-1.5 text-[11px] text-[var(--ink-sand)]">
                  {approved}/{total}
                </div>
                <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#362E29]">
                  <div
                    className="h-full bg-[#7CA982]"
                    style={{ width: `${approvedPct}%` }}
                  />
                  <div
                    className="h-full bg-[#D98245]"
                    style={{ width: `${inProgPct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Year(s) Course List */}
      <div className="mt-5 space-y-4">
        {visibleYears.map((y) => {
          const approvedCount = y.courses.filter((c) => c.status === 'approved').length;
          const inProgressCount = y.courses.filter((c) => c.status === 'in-progress').length;

          return (
            <div
              key={y.year}
              className="rounded-2xl border border-[var(--border-stone)] bg-[var(--surface-walnut)] p-4"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-stone)] pb-2.5">
                <span className="font-code text-xs font-semibold text-[var(--ink-parchment)]">
                  {dict.timeline.academicYearPrefix} {y.year}
                </span>
                <span className="font-code text-[11px] text-[var(--ink-sand)]">
                  {approvedCount}/{y.courses.length} {dict.timeline.academicApproved}
                  {inProgressCount > 0
                    ? ` · ${inProgressCount} ${dict.timeline.academicInProgress}`
                    : ''}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {y.courses.map((course) => {
                  const st = statusMeta[course.status];
                  const Icon = st.Icon;
                  return (
                    <div
                      key={course.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-stone)]/80 bg-[var(--surface-soft)] px-3 py-2.5 text-xs"
                    >
                      <span className="flex items-center gap-2 font-medium text-[var(--ink-parchment)]">
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${st.iconColor}`} />
                        <span>{course.name}</span>
                      </span>
                      <span
                        className={`font-code shrink-0 rounded-full border px-2 py-0.5 text-[10px] ${st.badge}`}
                      >
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
