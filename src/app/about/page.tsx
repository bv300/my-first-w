import type { Metadata } from 'next';
import BrandPageClient from './BrandPageClient';

export const metadata: Metadata = {
  title: 'About Our Brand & Values',
  description:
    'Learn the story of WARA Bathware. Engineered for lifetime durability, our premium sanitaryware, closets, and designer basins are fired at 1200°C to combine artistic design with unmatched performance.',
  keywords: [
    'WARA brand',
    'about WARA',
    'sanitaryware warranty',
    'vitreous china durability',
    'European bathware design',
    'WARA promise',
    'plumbing solutions company',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About WARA Bathware | Our Brand, Values & Quality Promise',
    description:
      'Learn the story of WARA Bathware. Engineered for lifetime durability, our premium sanitaryware, closets, and designer basins are fired at 1200°C.',
    url: 'https://www.warabath.com/about',
  },
};

export default function AboutPage() {
  return <BrandPageClient />;
}
