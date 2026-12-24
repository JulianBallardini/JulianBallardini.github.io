import type { Metadata } from 'next';
import { SITE_META } from '@/content/i18n';
import { HomeClient } from '@/components/HomeClient';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_META.domain
  }
};

export default function RootPage() {
  return <HomeClient />;
}
