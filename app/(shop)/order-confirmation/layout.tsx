import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Order Confirmation',
  description: 'Order confirmation from Vignesh Electricals.',
  path: '/order-confirmation',
  noIndex: true,
});

export default function OrderConfirmationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
