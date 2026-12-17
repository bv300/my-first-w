import type { Metadata } from 'next';
import ProductsPageClient from './ProductsPageClient';
import { ALL_PRODUCTS } from './productsData';

export const metadata: Metadata = {
  title: 'Premium Bathware & Plumbing Products',
  description:
    'Explore the WARA collection. Browse premium wall-hung water closets, designer wash basins, freestanding and wall-hung cabinets, CPVC/UPVC pipes, high-efficiency water pumps, and luxury bathroom fittings.',
  keywords: [
    'WARA closets',
    'designer wash basin models',
    'UPVC column pipe',
    'booster pumps India',
    'pedestal wash basins',
    'wall-hung vanity units',
    'chrome basin mixers',
    'bathroom fixtures',
  ],
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'WARA Bathware Catalog | Water Closets, Basins, Pumps & Fittings',
    description:
      'Explore the WARA collection. Browse premium water closets, designer wash basins, vanities, pipes, pumps, and luxury bathroom fittings.',
    url: 'https://www.warabath.com/products',
  },
};

export default function ProductsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': 'WARA Bathware Product Catalog',
    'description': 'Explore WARA’s premium water closets, designer wash basins, high-efficiency pumps, PVC pipes, cabinets, and premium bathroom fittings.',
    'url': 'https://www.warabath.com/products',
    'itemListElement': ALL_PRODUCTS.slice(0, 15).map((p, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'item': {
        '@type': 'Product',
        'name': `${p.name} (${p.model})`,
        'image': p.image.trim(),
        'model': p.model,
        'category': p.subCategory,
        'size': p.size,
        'brand': {
          '@type': 'Brand',
          'name': 'WARA'
        },
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'INR',
          'offers': [
            {
              '@type': 'Offer',
              'itemCondition': 'https://schema.org/NewCondition',
              'availability': 'https://schema.org/InStock',
              'seller': {
                '@type': 'Organization',
                'name': 'WARA Bathware'
              }
            }
          ]
        }
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductsPageClient />
    </>
  );
}