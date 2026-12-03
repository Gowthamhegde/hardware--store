import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { getStorePhotoByKey } from '@/lib/store-images';
import {
  buildPageMetadata,
  findProductBySlug,
  getBreadcrumbJsonLd,
  getProductJsonLd,
} from '@/lib/seo';

interface ProductLayoutProps {
  children: React.ReactNode;
  params: { slug: string };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await findProductBySlug(params.slug);

  if (!product) {
    return buildPageMetadata({
      title: 'Product Not Found',
      description: 'The requested electrical or home theatre product could not be found at Vignesh Electricals.',
      path: `/product/${params.slug}`,
      noIndex: true,
    });
  }

  const image = getStorePhotoByKey(product.id, product.image_url, product.brand);
  const title = product.brand ? `${product.name} (${product.brand})` : product.name;
  const description = `${product.description} Available at Vignesh Electricals (vigneshelectricals) — VIGNESH Electrical Power House, Bengaluru.`;

  return buildPageMetadata({
    title,
    description,
    path: `/product/${product.slug}`,
    image,
    keywords: [
      product.name,
      product.category,
      ...(product.brand ? [product.brand] : []),
    ],
  });
}

export default async function ProductLayout({ children, params }: ProductLayoutProps) {
  const product = await findProductBySlug(params.slug);

  return (
    <>
      {product && (
        <JsonLd
          data={[
            getProductJsonLd(product),
            getBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Shop', path: '/shop' },
              { name: product.name, path: `/product/${product.slug}` },
            ]),
          ]}
        />
      )}
      {children}
    </>
  );
}
