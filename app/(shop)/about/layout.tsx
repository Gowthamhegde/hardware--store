import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { STORE_CONFIG } from '@/lib/constants';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Vignesh Electricals',
  description: `Learn about Vignesh Electricals (vigneshelectricals) — ${STORE_CONFIG.name}, serving Bengaluru homeowners, electricians, and contractors since ${STORE_CONFIG.established}.`,
  path: '/about',
  keywords: ['about vigneshelectricals', 'Vignesh Electricals Basaveshwar Nagar', 'Bengaluru electrical supplier'],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      {children}
    </>
  );
}
