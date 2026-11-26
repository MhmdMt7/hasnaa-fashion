import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCTS, getProductBySlug } from '@/data/products';
import { ProductDetailClient } from '@/components/ProductDetailClient';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://hasnaa-store.vercel.app';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return { title: 'المنتج غير موجود' };
  }

  const title = `${product.title.ar} | ${product.title.en}`;
  const description = `${product.desc.ar} — السعر: ${product.price} ج.م`;
  const url = `${SITE_URL}/products/${product.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      url,
      title: `${title} | حسناء HASNAA`,
      description,
      images: [
        {
          url: product.image,
          width: 700,
          height: 875,
          alt: product.title.ar,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | حسناء HASNAA`,
      description,
      images: [product.image],
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title.ar,
    alternateName: product.title.en,
    image: [product.image],
    description: product.desc.ar,
    sku: product.id.toUpperCase(),
    brand: {
      '@type': 'Brand',
      name: 'HASNAA | حسناء',
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: 'EGP',
      price: product.price,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
