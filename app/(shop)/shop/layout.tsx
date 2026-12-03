import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Shop Electrical Supplies, Switches, Cables & Home Theatre',
  description:
    'Browse the full Vignesh Electricals (vigneshelectricals) catalog at VIGNESH Electrical Power House: Anchor, Legrand, Panasonic, Schneider, Havells, Finolex wires, MCBs, smart home & home theatre.',
  path: '/shop',
  keywords: [
    'buy electrical supplies online',
    'modular switches',
    'Anchor switches',
    'Legrand switches',
    'Finolex wires',
    'Havells cables',
    'MCB distribution boards',
  ],
});

export default function ShopCatalogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Shop', path: '/shop' },
        ])}
      />
      {children}
    </>
  );
}
