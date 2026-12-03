import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './providers';
import JsonLd from '@/components/JsonLd';
import { getSiteUrl, getStoreJsonLd, getWebSiteJsonLd, SEO_BRAND } from '@/lib/seo';

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  process.env.GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SEO_BRAND.defaultTitle,
    template: SEO_BRAND.titleTemplate,
  },
  description: SEO_BRAND.defaultDescription,
  applicationName: SEO_BRAND.primaryName,
  keywords: SEO_BRAND.keywords,
  authors: [{ name: SEO_BRAND.fullName, url: getSiteUrl() }],
  creator: SEO_BRAND.fullName,
  publisher: SEO_BRAND.fullName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: SEO_BRAND.locale,
    url: '/',
    siteName: `${SEO_BRAND.primaryName} (${SEO_BRAND.handle}) — ${SEO_BRAND.fullName}`,
    title: SEO_BRAND.defaultTitle,
    description: SEO_BRAND.defaultDescription,
    images: [
      {
        url: SEO_BRAND.ogImage,
        alt: `${SEO_BRAND.primaryName} (${SEO_BRAND.handle}) Logo`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_BRAND.defaultTitle,
    description: SEO_BRAND.defaultDescription,
    images: [SEO_BRAND.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: ['/favicon.ico', '/logo.jpeg'],
    apple: '/logo.jpeg',
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="font-sans bg-enclosure text-cable-white antialiased">
        <JsonLd data={[getWebSiteJsonLd(), getStoreJsonLd()]} />
        <ThemeProvider>
          <div className="bg-orb-1" />
          <div className="bg-orb-2" />
          {children}
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
