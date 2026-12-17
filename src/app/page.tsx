import type { Metadata } from 'next';
import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import Gallery from '@/components/Gallery/Gallery';
import Footer from '@/components/Footer/Footer';
import About from '@/components/About/About';
import Testimonial from '@/components/Testimonial/Testimonial';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'WARA Bathware | Premium Sanitaryware & Plumbing Solutions',
  description:
    'WARA provides durable, high-quality bathware and plumbing solutions. Discover designer wash basins, water closets, PVC pipes, taps, water pumps, and bathroom fittings fired at 1200°C for lifetime resistance.',
  keywords: [
    'WARA Bathware',
    'sanitaryware brand India',
    'designer wash basin',
    'water closet',
    'wall hung closet',
    'water pump',
    'PVC pipes',
    'bathroom fittings',
    'cabinet wash basin',
    'vitreous china sanitaryware',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'WARA Bathware | Premium Sanitaryware & Plumbing Solutions',
    description:
      'Explore WARA durable bathware and plumbing solutions. Discover designer wash basins, water closets, PVC pipes, taps, water pumps, and bathroom fittings.',
    url: 'https://www.warabath.com',
  },
};

const sectionStyles = `
  @keyframes sectionFadeIn {
    from {
      opacity: 0;
      transform: translateY(15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .section-fade-1 {
    animation: sectionFadeIn 0.7s ease-out 0.1s both;
  }
  .section-fade-2 {
    animation: sectionFadeIn 0.7s ease-out 0.3s both;
  }
  .section-fade-3 {
    animation: sectionFadeIn 0.7s ease-out 0.5s both;
  }
  .section-fade-4 {
    animation: sectionFadeIn 0.7s ease-out 0.7s both;
  }
`;

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  'name': 'WARA Bathware',
  'alternateName': 'WARA',
  'url': 'https://www.warabath.com',
  'logo': 'https://media.raihsuite.com/RS0008/web/logo/blue-logo.png',
  'sameAs': [
    'https://facebook.com',
    'https://www.instagram.com/wara_bath_ware/'
  ]
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  'name': 'WARA Bathware',
  'url': 'https://www.warabath.com'
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': [
    {
      '@type': 'Question',
      'name': 'What materials are WARA wash basins and water closets made of?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Every WARA wash basin and water closet is cast from premium vitreous china and fired at a high temperature of 1200°C. This creates a double-glazed surface that is highly resistant to stains, scratches, and long-term wear.'
      }
    },
    {
      '@type': 'Question',
      'name': 'What warranty does WARA offer on its bathware products?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Every WARA bathware product is backed by a comprehensive manufacturer\'s warranty and dedicated after-sales support, ensuring peace of mind and long-lasting performance for both residential and commercial spaces.'
      }
    },
    {
      '@type': 'Question',
      'name': 'Does WARA provide plumbing and pressure booster pump systems?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Yes, WARA offers high-performance water pump motors (submersible, monoblock, jet, and booster pumps) and durable CPVC/UPVC pressure pipes and fittings designed for efficient water transfer and leak-proof flow.'
      }
    },
    {
      '@type': 'Question',
      'name': 'Where is the WARA Bathware showroom located?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'The WARA showroom and main office are located at 17/39 ABCD Building, Al Irshad Plaza, Karaya Masjid Compound, Pandikkad, Kerala - 676521, India.'
      }
    }
  ]
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white animate-fadeIn">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />
      <Header />

      <main className="flex-1">
        {/* HERO */}
        <section className="container-base px-4 md:px-0 section-fade-1">
          <Hero />
        </section>

        {/* TOP RATED BRANDS */}
        <section className={`${styles.wbSection} section-fade-2`}>
          <div className={styles.wbInner}>
            <div className={styles.wbHead}>
              <div className={styles.wbEyebrow}>
                <span className={styles.wbEyebrowDot} />
                Wara Collection
              </div>
              <h2 className={styles.wbHeadTitle}>
                Our Top-Rated <span>Wara Brands</span>
              </h2>
              <p className={styles.wbHeadDesc}>
                Premium bathware collections designed for every space — from designer wash basins to
                elegant water closets crafted for lasting beauty.
              </p>
            </div>

            <div className={styles.wbGrid}>
              {/* 01 */}
              <a href="/products?category=Wash+Basin" className={styles.wbItem}>
                <div
                  className={styles.wbItemImg}
                  style={{
                    backgroundImage:
                      "url('https://media.raihsuite.com/RS0008/web/about/wash-basin1.png')",
                  }}
                />
                <div className={styles.wbItemOverlay} />
                <div className={styles.wbItemBody}>
                  <div className={styles.wbItemCat}>Wash Basins</div>
                  <div className={styles.wbItemTitle}>Designer Basins</div>
                  <p className={styles.wbItemDesc}>
                    Contemporary wash basin designs that blend artistry with function — elevating
                    any bathroom into a statement space.
                  </p>
                </div>
              </a>

              {/* 02 */}
              <a href="/products?category=Water+Closet" className={styles.wbItem}>
                <div
                  className={styles.wbItemImg}
                  style={{
                    backgroundImage:
                      "url('https://media.raihsuite.com/RS0008/web/about/white-toilet-bowl-seat1.png')",
                  }}
                />
                <div className={styles.wbItemOverlay} />
                <div className={styles.wbItemBody}>
                  <div className={styles.wbItemCat}>Water Closets</div>
                  <div className={styles.wbItemTitle}>Wall-Hung WC</div>
                  <p className={styles.wbItemDesc}>
                    Space-saving wall-hung water closets with a clean silhouette.
                  </p>
                </div>
              </a>

              {/* 03 */}
              <a href="/products?category=Wash+Basin+Cabinet" className={styles.wbItem}>
                <div
                  className={styles.wbItemImg}
                  style={{
                    backgroundImage:
                      "url('https://media.raihsuite.com/RS0008/web/about/modern-bathroom-authentic-interior-design.jpg')",
                  }}
                />
                <div className={styles.wbItemOverlay} />
                <div className={styles.wbItemBody}>
                  <div className={styles.wbItemCat}>Wash Basin Cabinet</div>
                  <div className={styles.wbItemTitle}>Pedestal Basins</div>
                  <p className={styles.wbItemDesc}>
                    Elegant pedestal basin designs that combine graceful styling with practical
                    everyday functionality for modern bathrooms.
                  </p>
                </div>
              </a>

              {/* 04 */}
              <a href="/products?category=PVC+Pipes+%26+Tap" className={styles.wbItem}>
                <div
                  className={styles.wbItemImg}
                  style={{
                    backgroundImage:
                      "url('https://media.raihsuite.com/RS0008/web/about/pvc-new.png')",
                  }}
                />
                <div className={styles.wbItemOverlay} />
                <div className={styles.wbItemBody}>
                  <div className={styles.wbItemCat}>PVC PIPES & TAP</div>
                  <div className={styles.wbItemTitle}>Reliable Water Flow</div>
                  <p className={styles.wbItemDesc}>
                    Durable PVC pipes, fittings and taps engineered for dependable water flow,
                    leak-resistant connections and long-lasting plumbing performance.
                  </p>
                </div>
              </a>

              {/* 05 */}
              <a href="/products?category=Motors" className={styles.wbItem}>
                <div
                  className={styles.wbItemImg}
                  style={{
                    backgroundImage:
                      "url('https://media.raihsuite.com/RS0008/web/about/water-pump.png')",
                  }}
                />
                <div className={styles.wbItemOverlay} />
                <div className={styles.wbItemBody}>
                  <div className={styles.wbItemCat}>Water Pump</div>
                  <div className={styles.wbItemTitle}>Efficient Water Transfer</div>
                  <p className={styles.wbItemDesc}>
                    Reliable water pumps built for efficient transfer, steady pressure and smooth
                    performance across residential and commercial applications.
                  </p>
                </div>
              </a>

              {/* 06 */}
              <a href="/products?category=Bathroom+Fittings" className={styles.wbItem}>
                <div
                  className={styles.wbItemImg}
                  style={{
                    backgroundImage:
                      "url('https://media.raihsuite.com/RS0008/web/about/Bathroom%2BFittings.png')",
                  }}
                />
                <div className={styles.wbItemOverlay} />
                <div className={styles.wbItemBody}>
                  <div className={styles.wbItemCat}>Bathroom Fittings</div>
                  <div className={styles.wbItemTitle}>Complete Bathroom Solutions</div>
                  <p className={styles.wbItemDesc}>
                    Complete bathroom fittings with refined finishes and dependable performance to
                    bring comfort, convenience and a polished look to every space.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>
        {/* ABOUT */}
        <div className="section-fade-3">
          <About />
        </div>

        {/* GALLERY */}
        <section className="py-16 px-4 md:px-0 section-fade-4">
          <div className="container-base">
            <Gallery />
          </div>
        </section>

        {/* TESTIMONIAL */}
        <Testimonial />
      </main>

      <Footer />
    </div>
  );
}
