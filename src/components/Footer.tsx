import { DICTIONARIES, SITE_META, type Locale } from '@/content/i18n';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const dict = DICTIONARIES[locale];

  return (
    <footer className="mx-auto max-w-[920px] px-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-stone)] pt-6 text-sm text-[var(--ink-muted)]">
        <span>
          © 2027 {SITE_META.name}. {dict.footer.copyright}
        </span>

        <div className="flex flex-wrap gap-5 font-semibold text-[var(--ink-parchment)]">
          <a href={`mailto:${SITE_META.email}`} className="hover:text-[var(--accent-copper)]">
            Email
          </a>
          <a
            href={SITE_META.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-copper)]"
          >
            GitHub
          </a>
          <a
            href={SITE_META.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-copper)]"
          >
            LinkedIn
          </a>
          <a
            href={SITE_META.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-copper)]"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
