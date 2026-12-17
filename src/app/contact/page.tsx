import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact Us & Store Location',
  description:
    'Get in touch with WARA Bathware. Visit our main showroom in Pandikkad, Kerala, call +91 80 8666 1300, or send us a message online for premium bathware solutions, dealer partnerships, and bulk quotes.',
  keywords: [
    'contact WARA',
    'WARA showroom location',
    'WARA phone number',
    'WARA email address',
    'bathware dealer Kerala',
    'plumbing quotes',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact WARA Bathware | Showroom Address, Phone & Support',
    description:
      'Get in touch with WARA Bathware. Visit our showroom in Pandikkad, Kerala, call us, or send an online message for premium bathware solutions.',
    url: 'https://www.warabath.com/contact',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  'name': 'WARA Bathware',
  'image': 'https://media.raihsuite.com/RS0008/web/logo/blue-logo.png',
  'telephone': '+91 80 8666 1300',
  'email': 'warabathware@gmail.com',
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': '17/39 ABCD BUILDING, AL IRSHAD PLASA KARAYA MASJID COMBOUNT, KARAYA',
    'addressLocality': 'PANDIKKAD',
    'addressRegion': 'Kerala',
    'postalCode': '676521',
    'addressCountry': 'IN',
  },
  'geo': {
    '@type': 'GeoCoordinates',
    'latitude': '11.119979',
    'longitude': '76.229987',
  },
  'url': 'https://www.warabath.com/contact',
  'hasMap': 'https://maps.app.goo.gl/R3HMnoNFRLGBDZf3A',
  'openingHoursSpecification': [
    {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'opens': '08:30',
      'closes': '21:00',
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactPageClient />
    </>
  );
}