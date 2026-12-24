import type { Metadata } from 'next';
import { SITE_META } from '@/content/i18n';
import { LocaleProvider } from '@/components/LocaleProvider';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.domain),
  title: `${SITE_META.name} — Fullstack & AI-Integrated Apps`,
  description:
    'Fullstack developer and Systems Engineering student at UTN Santa Fe focused on AI-integrated web applications, workflow automation, and modern fullstack engineering.',
  openGraph: {
    title: `${SITE_META.name} — Portfolio 2027`,
    description:
      'Fullstack web products, AI integrations, and workflow automation across Next.js, React, Angular, Spring Boot, and Node.js.',
    images: [{ url: '/assets/og-image.png', width: 1200, height: 630 }]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#5BA4E6] selection:text-[#0B111A]">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
