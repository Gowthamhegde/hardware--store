import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Build Your Electrical & Home Theatre Setup',
  description:
    'Configure a complete home theatre, cabling, smart control, and modular switch package with Vignesh Electricals (vigneshelectricals).',
  path: '/build-setup',
  keywords: ['custom home theatre builder', 'electrical setup configurator', 'vigneshelectricals setup'],
});

export default function BuildSetupLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Build a Setup', path: '/build-setup' },
        ])}
      />
      {children}
    </>
  );
}
