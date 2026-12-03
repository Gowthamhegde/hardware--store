import type { Metadata } from 'next';
import BentoGrid from '@/components/BentoGrid';
import DeferredBackgroundModel from '@/components/DeferredBackgroundModel';
import BrandGrid from '@/components/BrandGrid';
import { buildPageMetadata, SEO_BRAND } from '@/lib/seo';

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: SEO_BRAND.defaultTitle,
    description: SEO_BRAND.defaultDescription,
    path: '/',
  }),
  title: {
    absolute: SEO_BRAND.defaultTitle,
  },
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-enclosure transition-colors duration-500">
      {/* Animated Background */}
      <DeferredBackgroundModel />
      
      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col items-center">
        <BentoGrid />
        
        {/* Brand Showcase Section */}
        <div className="w-full border-t border-white/5 bg-black/20 backdrop-blur-sm mt-8">
          <BrandGrid />
        </div>
      </div>
    </div>
  );
}
