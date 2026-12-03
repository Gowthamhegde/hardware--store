import type { Metadata } from 'next';
import { STORE_CONFIG } from '@/lib/constants';
import { getMockProducts } from '@/lib/mock-store';
import { getStorePhotoByKey } from '@/lib/store-images';
import { supabase } from '@/lib/supabase';
import type { Product } from '@/types';

const DEFAULT_SITE_URL = 'https://www.vigneshelectricals.shop';

export function getSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_APP_URL,
    DEFAULT_SITE_URL,
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;
    const trimmed = candidate.trim().replace(/\/+$/, '');
    try {
      const parsed = new URL(trimmed);
      return parsed.origin;
    } catch {
      continue;
    }
  }

  return DEFAULT_SITE_URL;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return `${getSiteUrl()}/logo.jpeg`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

export const SEO_BRAND = {
  primaryName: 'Vignesh Electricals',
  handle: 'vigneshelectricals',
  fullName: STORE_CONFIG.name,
  defaultTitle: 'Vignesh Electricals (vigneshelectricals) | VIGNESH Electrical Power House',
  titleTemplate: '%s | Vignesh Electricals (vigneshelectricals)',
  defaultDescription:
    'Official website of Vignesh Electricals (vigneshelectricals) — VIGNESH Electrical Power House in Basaveshwar Nagar, Bengaluru. Shop switches, sockets, wires, cables, MCBs, smart home gear, and home theatre systems.',
  ogImage: '/logo.jpeg',
  locale: 'en_IN',
  keywords: [
    'vigneshelectricals',
    'vigneshelectricals.shop',
    'vignesh electricals',
    'VIGNESH Electrical Power House',
    'vignesh electrical powerhouse',
    'vignesh electricals bengaluru',
    'vignesh electricals basaveshwar nagar',
    'electrical store bengaluru',
    'hardware and electrical shop',
    'modular switches and sockets',
    'wires and cables',
    'MCB and distribution boards',
    'home theatre systems bengaluru',
    'smart home electricals',
    'Anchor',
    'Legrand',
    'Havells',
    'Finolex',
    'Schneider Electric',
    'Panasonic',
  ],
};

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: 'website' | 'article';
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = SEO_BRAND.ogImage,
  keywords = [],
  noIndex = false,
  type = 'website',
}: BuildPageMetadataOptions): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  const mergedKeywords = Array.from(new Set([...SEO_BRAND.keywords, ...keywords]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      locale: SEO_BRAND.locale,
      url: canonicalPath,
      siteName: `${SEO_BRAND.primaryName} (${SEO_BRAND.handle}) — ${SEO_BRAND.fullName}`,
      title,
      description,
      images: [
        {
          url: image,
          alt: `${title} — ${SEO_BRAND.primaryName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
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
  };
}

export function getWebSiteJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: SEO_BRAND.primaryName,
    alternateName: [
      SEO_BRAND.handle,
      SEO_BRAND.fullName,
      'Vignesh Electrical Power House',
      'Vignesh Electricals Bengaluru',
    ],
    description: SEO_BRAND.defaultDescription,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/shop?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getStoreJsonLd() {
  const siteUrl = getSiteUrl();
  const formattedPhone = `+91-${STORE_CONFIG.phone.replace(/\s+/g, '-')}`;

  return {
    '@context': 'https://schema.org',
    '@type': ['HardwareStore', 'Store', 'LocalBusiness'],
    '@id': `${siteUrl}/#organization`,
    name: STORE_CONFIG.name,
    alternateName: [
      SEO_BRAND.handle,
      SEO_BRAND.primaryName,
      'Vignesh Electrical Power House',
    ],
    url: siteUrl,
    logo: toAbsoluteUrl('/logo.jpeg'),
    image: [
      toAbsoluteUrl('/logo.jpeg'),
      toAbsoluteUrl('/store-photos/photo-01.jpeg'),
    ],
    description: SEO_BRAND.defaultDescription,
    telephone: formattedPhone,
    email: STORE_CONFIG.email,
    foundingDate: String(STORE_CONFIG.established),
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, Debit Card, UPI, Online Payment',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${STORE_CONFIG.address.line1}, ${STORE_CONFIG.address.line2}`,
      addressLocality: STORE_CONFIG.address.city,
      addressRegion: 'Karnataka',
      postalCode: STORE_CONFIG.address.zip,
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Bengaluru' },
      { '@type': 'State', name: 'Karnataka' },
      { '@type': 'Country', name: 'India' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '16:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: formattedPhone,
      email: STORE_CONFIG.email,
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Kannada', 'Hindi', 'Tamil'],
    },
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function getProductJsonLd(product: Product) {
  const productUrl = toAbsoluteUrl(`/product/${product.slug}`);
  const imagePath = getStorePhotoByKey(product.id, product.image_url, product.brand);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.long_description || product.description,
    sku: product.id,
    image: [toAbsoluteUrl(imagePath)],
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: product.brand || SEO_BRAND.primaryName,
    },
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'INR',
      price: product.price,
      availability:
        product.stock > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: STORE_CONFIG.name,
      },
    },
  };
}

export async function findProductBySlug(slug: string): Promise<Product | null> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .single();

      if (!error && data) {
        return data as Product;
      }
    } catch {
      // Fall back to static catalog when database is unavailable
    }
  }

  return getMockProducts().find((item) => item.slug === slug) ?? null;
}

export async function getAllIndexableProducts(): Promise<Product[]> {
  const mockProducts = getMockProducts();

  if (!supabase) {
    return mockProducts;
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return mockProducts;
    }

    const bySlug = new Map<string, Product>();
    for (const item of mockProducts) {
      bySlug.set(item.slug, item);
    }
    for (const item of data as Product[]) {
      bySlug.set(item.slug, item);
    }
    return Array.from(bySlug.values());
  } catch {
    return mockProducts;
  }
}
