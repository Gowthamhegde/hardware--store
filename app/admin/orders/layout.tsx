import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Admin Orders',
  description: 'Manage store customer orders.',
  path: '/admin/orders',
  noIndex: true,
});

export default function AdminOrdersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
