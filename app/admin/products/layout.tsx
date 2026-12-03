import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Admin Products',
  description: 'Manage store product inventory.',
  path: '/admin/products',
  noIndex: true,
});

export default function AdminProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
