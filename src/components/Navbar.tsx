'use client';

import Link from 'next/link';
import { FileDown, Globe } from 'lucide-react';
import { DICTIONARIES, SITE_META, type Locale } from '@/content/i18n';
import { useLocale } from './LocaleProvider';

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const { toggleLocale } = useLocale();
  const dict = DICTIONARIES[locale];
  const otherLocale: Locale = locale === 'en' ? 'es' : 'en';

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-stone)] bg-[#0B111A]/85 backdrop-blur-md">
      <div className="mx-auto flex min-h-[60px] max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-3">
        <Link
          href="/"
          className="font-code text-sm font-semibold tracking-wider text-[var(--ink-parchment)] transition-colors hover:text-[var(--accent-copper)]"
        >
          {SITE_META.monogram}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden flex-wrap items-center gap-6 text-sm font-medium text-[var(--ink-sand)] md:flex"
        >
          <Link href="/#work" className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.projects}
          </Link>
          <Link href="/#about" className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.about}
          </Link>
          <Link href="/#academic" className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.academic}
          </Link>
          <Link href="/#experience" className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.experience}
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={`Switch language to ${otherLocale.toUpperCase()}`}
            className="font-code inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-stone)] bg-[var(--surface-walnut)] px-3 py-1.5 text-xs text-[var(--ink-parchment)] transition-colors hover:border-[var(--accent-copper)]"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--accent-copper)]" />
            <span>
              {locale.toUpperCase()} / <span className="text-[var(--ink-sand)]">{dict.nav.switchLabel}</span>
            </span>
          </button>

          <a
            href={SITE_META.cvUrl[locale]}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#5BA4E6] to-[#3B82D6] px-3.5 py-1.5 text-xs font-bold text-[#0B111A] transition-opacity hover:opacity-90"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>{dict.nav.resumePdf}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
