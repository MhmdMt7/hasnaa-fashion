import { PRODUCTS } from '@/data/products';
import { HeroSection } from '@/components/HeroSection';
import { CatalogSection } from '@/components/CatalogSection';
import { PromoBanner } from '@/components/PromoBanner';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://hasnaa-store.vercel.app';

export default function HomePage() {
  const storeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    name: 'حسناء | HASNAA',
    description:
      'علامة حسناء للأزياء والإكسسوارات النسائية العصرية — ملابس كاجوال، حقائب جلدية، وإكسسوارات مطلية ذهب.',
    url: SITE_URL,
    priceRange: 'EGP 310 - EGP 1480',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'EG',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
      />
      <HeroSection />
      <CatalogSection initialProducts={PRODUCTS} />
      <PromoBanner />
    </>
  );
}
