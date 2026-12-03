import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './providers';
import JsonLd from '@/components/JsonLd';
import { getSiteUrl, getStoreJsonLd, getWebSiteJsonLd, SEO_BRAND } from '@/lib/seo';

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ 
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-display'
});
const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '600'],
  subsets: ["latin"],
  variable: '--font-mono'
});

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
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className={`${inter.className} bg-enclosure text-cable-white antialiased`}>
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
