import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_META } from '@/content/i18n';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces'
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta'
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono'
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.domain),
  title: `${SITE_META.name} — Fullstack Software Engineer`,
  description:
    'Fullstack developer and Systems Engineering student at UTN Santa Fe shipping production apps across React, Next.js, Angular, Spring Boot, and Node.js.',
  openGraph: {
    title: `${SITE_META.name} — Portfolio 2027`,
    description:
      'End-to-end web products across React, Next.js, Angular, Spring Boot, and Node.js.',
    images: [{ url: '/assets/og-image.png', width: 1200, height: 630 }]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#D98245] selection:text-[#171311]">
        {children}
      </body>
    </html>
  );
}
