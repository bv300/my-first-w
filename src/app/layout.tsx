import './globals.css';
import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import PageLoader from '@/components/PageLoader/PageLoader';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'WARA Bathware | Premium Sanitaryware & Plumbing Solutions',
    template: '%s | WARA Bathware',
  },
  description:
    'WARA provides durable, high-quality bathware and plumbing solutions. Discover designer wash basins, water closets, PVC pipes, taps, water pumps, and bathroom fittings fired at 1200°C for lifetime resistance.',
  keywords: [
    'WARA Bathware',
    'sanitaryware',
    'plumbing solutions',
    'designer wash basin',
    'water closet',
    'wall hung closet',
    'water pump',
    'PVC pipes',
    'bathroom fittings',
    'cabinet wash basin',
    'vitreous china sanitaryware',
  ],
  authors: [{ name: 'WARA Bathware' }],
  creator: 'WARA Bathware',
  publisher: 'WARA Bathware',
  metadataBase: new URL('https://www.warabath.com'), // Replace with actual domain if known
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: 'https://media.raihsuite.com/RS0008/web/Tittle-logo/tittle-logo.png',
    shortcut: 'https://media.raihsuite.com/RS0008/web/Tittle-logo/tittle-logo.png',
    apple: 'https://media.raihsuite.com/RS0008/web/Tittle-logo/tittle-logo.png',
  },
  openGraph: {
    title: 'WARA Bathware | Premium Sanitaryware & Plumbing Solutions',
    description:
      'Discover WARA durable bathware, designer closets, wash basins, premium cabinets, high-pressure water pumps, and plumbing solutions built to last.',
    url: 'https://www.warabath.com',
    siteName: 'WARA Bathware',
    images: [
      {
        url: 'https://media.raihsuite.com/RS0008/web/Tittle-logo/tittle-logo.png',
        width: 800,
        height: 800,
        alt: 'WARA Bathware logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WARA Bathware | Premium Sanitaryware & Plumbing Solutions',
    description:
      'Discover WARA durable bathware, designer closets, wash basins, premium cabinets, high-pressure water pumps, and plumbing solutions built to last.',
    images: ['https://media.raihsuite.com/RS0008/web/Tittle-logo/tittle-logo.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="animate-page-fade-in">
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
