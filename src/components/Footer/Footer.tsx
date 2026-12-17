'use client';

import { useState } from 'react';
import styles from './Footer.module.css';

const NAV = {
  Products: [
    'Wash Basins',
    'Water Closets',
    'Motors',
    'Pvc Pipes & Tap',
    'Bathroom Fittings',
    'Wash Basin Cabinet',
  ],
  Company: ['About WARA', 'Contact Us'],
};

const NAV_HREF: Record<string, string> = {
  // ── Products ──────────────────────────────────────────
  'Wash Basins':        '/products?category=Wash+Basin',
  'Water Closets':      '/products?category=Water+Closet',
  'Motors':             '/products?category=Motors',
  'Pvc Pipes & Tap':    '/products?category=PVC+Pipes+%26+Tap',
  'Bathroom Fittings':  '/products?category=Bathroom+Fittings',
  'Wash Basin Cabinet': '/products?category=Wash+Basin+Cabinet',

  // ── Company ───────────────────────────────────────────
  'About WARA': '/about',
  'Contact Us': '/contact',
};

const CONTACT = [
  {
    icon: 'location',
    text: '17/39 ABCD BUILDING, AL IRSHAD PLASA KARAYA MASJID COMBOUNT, KARAYA PANDIKKAD - 676521',
  },
  { icon: 'phone', text: '+91 80 8666 1300' },
  { icon: 'email', text: 'warabathware@gmail.com' },
];

const ICONS: Record<string, JSX.Element> = {
  location: (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  phone: (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.54a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  email: (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
};

function Panel({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className={`${styles.panel} ${open ? styles.panelOpen : ''}`}>
      <button className={styles.panelBtn} onClick={onToggle} aria-expanded={open}>
        <span className={styles.panelLabel}>{label}</span>
        <span className={styles.arrow} aria-hidden="true">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      <div className={styles.panelBody}>
        <div className={styles.panelInner}>{children}</div>
      </div>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (k: string) => setOpen((p) => (p === k ? null : k));

  return (
    <footer className={styles.footer}>
      <div className={styles.stripe} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.grid}>

          {/* ── Brand ── */}
          <div className={styles.brandCol}>
            <img
              src="https://media.raihsuite.com/RS0008/web/logo/logo-white.png"
              alt="WARA Bathware"
              className={styles.logo}
            />
            <p className={styles.tagline}>Premium Bathware Solution</p>
            <div className={styles.socials}>
              {[
                {
                  href: 'https://www.instagram.com/wara_bath_ware/',
                  label: 'Instagram',
                  icon: (
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                },
                {
                  href: 'https://wa.me/918086661300',
                  label: 'WhatsApp',
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.558 4.121 1.532 5.853L.054 23.61a.5.5 0 0 0 .609.61l5.803-1.467A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.942 9.942 0 0 1-5.072-1.383l-.364-.216-3.773.954.982-3.692-.236-.38A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.soc}
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Mobile accordions ── */}
          <div className={styles.accordions}>
            {Object.entries(NAV).map(([heading, links]) => (
              <Panel
                key={heading}
                label={heading}
                open={open === heading}
                onToggle={() => toggle(heading)}
              >
                <ul className={styles.navList}>
                  {links.map((link) => (
                    <li key={link}>
                      <a href={NAV_HREF[link] ?? '/products'} className={styles.navLink}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </Panel>
            ))}
            <Panel label="Contact" open={open === 'Contact'} onToggle={() => toggle('Contact')}>
              <ul className={styles.contactList}>
                {CONTACT.map((c) => (
                  <li key={c.icon} className={styles.contactItem}>
                    <span className={styles.cDot}>{ICONS[c.icon]}</span>
                    <span>{c.text}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* ── Desktop static columns ── */}
          <div className={styles.desktopCols}>
            {Object.entries(NAV).map(([heading, links]) => (
              <div key={heading} className={styles.navCol}>
                <h4 className={styles.navHead}>{heading}</h4>
                <ul className={styles.navList}>
                  {links.map((link) => (
                    <li key={link}>
                      <a href={NAV_HREF[link] ?? '/products'} className={styles.navLink}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className={styles.navCol}>
              <h4 className={styles.navHead}>Contact</h4>
              <ul className={styles.contactList}>
                {CONTACT.map((c) => (
                  <li key={c.icon} className={styles.contactItem}>
                    <span className={styles.cDot}>{ICONS[c.icon]}</span>
                    <span>{c.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {year} WARA Bathware. All rights reserved.</p>
          <p className={styles.credit}>
            Designed &amp; Developed by{' '}
            <a
              href="https://www.raihsoft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
              style={{ display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}
            >
              <img 
                src="https://media.raihsuite.com/RS0013/raihsoft-logo-light.PNG" 
                alt="raihsoft" 
                style={{ height: '12px', width: 'auto', marginLeft: '0px', marginTop: '-3px' }} 
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}