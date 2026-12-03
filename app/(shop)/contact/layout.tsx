import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { STORE_CONFIG } from '@/lib/constants';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact & Store Location in Basaveshwar Nagar, Bengaluru',
  description: `Contact Vignesh Electricals (vigneshelectricals) — ${STORE_CONFIG.name} at ${STORE_CONFIG.address.line2}, ${STORE_CONFIG.address.city} ${STORE_CONFIG.address.zip}. Call ${STORE_CONFIG.phone} or email ${STORE_CONFIG.email}.`,
  path: '/contact',
  keywords: [
    'contact vigneshelectricals',
    'Vignesh Electricals phone number',
    'Vignesh Electricals Basaveshwar Nagar address',
    'West of Chord Road electrical store',
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      {children}
    </>
  );
}
