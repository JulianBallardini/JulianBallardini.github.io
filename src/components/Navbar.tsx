'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileDown, Globe } from 'lucide-react';
import { DICTIONARIES, SITE_META, type Locale } from '@/content/i18n';

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const dict = DICTIONARIES[locale];
  const otherLocale: Locale = locale === 'en' ? 'es' : 'en';

  const switchedPath = pathname.replace(/^\/(en|es)(?=\/|$)/, `/${otherLocale}`);
  const targetSwitchHref = switchedPath === pathname ? `/${otherLocale}` : switchedPath;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-stone)] bg-[#171311]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-3.5">
        <Link
          href={`/${locale}`}
          className="group font-code inline-flex items-center gap-2.5 text-sm font-semibold tracking-wider text-[var(--ink-parchment)] transition-colors hover:text-[var(--accent-copper)]"
        >
          <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[var(--accent-copper)]/60 bg-[var(--surface-soft)] transition-transform group-hover:scale-105">
            <Image
              src="/assets/avatar-circle.png"
              alt={SITE_META.name}
              fill
              sizes="28px"
              className="object-cover"
            />
          </span>
          <span>{SITE_META.monogram}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden flex-wrap items-center gap-6 text-sm font-medium text-[var(--ink-sand)] md:flex"
        >
          <Link href={`/${locale}#work`} className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.projects}
          </Link>
          <Link href={`/${locale}#about`} className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.about}
          </Link>
          <Link href={`/${locale}#academic`} className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.academic}
          </Link>
          <Link href={`/${locale}#experience`} className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.experience}
          </Link>
          <Link href={`/${locale}#contact`} className="transition-colors hover:text-[var(--accent-copper)]">
            {dict.nav.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={targetSwitchHref}
            aria-label={`Switch language to ${otherLocale.toUpperCase()}`}
            className="font-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-stone)] bg-[var(--surface-walnut)] px-3 py-1.5 text-xs text-[var(--ink-parchment)] transition-colors hover:border-[var(--accent-copper)]"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--accent-copper)]" />
            <span>
              {locale.toUpperCase()} / <span className="text-[var(--ink-sand)]">{dict.nav.switchLabel}</span>
            </span>
          </Link>

          <a
            href={SITE_META.cvUrl[locale]}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#D98245] to-[#B45F29] px-3.5 py-1.5 text-xs font-bold text-[#171311] transition-opacity hover:opacity-90"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>{dict.nav.resumePdf}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
