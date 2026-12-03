import type { MetadataRoute } from 'next';
import { SEO_BRAND } from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SEO_BRAND.primaryName} — ${SEO_BRAND.fullName}`,
    short_name: SEO_BRAND.handle,
    description: SEO_BRAND.defaultDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0C10',
    theme_color: '#00F3FF',
    icons: [
      {
        src: '/logo.jpeg',
        sizes: '640x640',
        type: 'image/jpeg',
      },
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
