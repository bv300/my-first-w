'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './Header.module.css';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const PAGE_HEROES: Record<string, { image: string; title: string; subtitle: string }> = {
  '/about': {
    image: 'https://media.raihsuite.com/RS0008/web/about/AboutHead.png',
    title: 'About Wara Bathware',
    subtitle: 'Trusted by Thousands, Built to Last',
  },
  '/products': {
    image: 'https://media.raihsuite.com/RS0008/web/product/Waraproduct.png',
    title: 'Our Products',
    subtitle: 'From Fittings to Fixtures — Everything You Need',
  },
  '/contact': {
    image: 'https://media.raihsuite.com/RS0008/web/home/Wara%20Premium%20Plumbing.png',
    title: 'Contact Us',
    subtitle: "We'd Love to Hear From You",
  },
};

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const hero = PAGE_HEROES[pathname] ?? null;
  const isScrolled = scrolled;

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
    const updateHeaderHeight = () => {
      if (headerRef.current) {
        document.documentElement.style.setProperty('--header-height', `${headerRef.current.offsetHeight}px`);
      }
    };
    updateHeaderHeight();
    const onScroll = () => {
      const scrollPos = window.scrollY || document.documentElement.scrollTop;
      setScrolled(scrollPos > 10);
      updateHeaderHeight();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateHeaderHeight);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, mounted]);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const close = () => setMenuOpen(false);

  return (
    <>
      {/* ── Page hero banner ── */}
      {hero && (
        <div className={styles.pageHero} style={{ backgroundImage: `url('${hero.image}')` }}>
          <div className={styles.pageHeroOverlay} />
          <div className={styles.pageHeroContent}>
            <p className={styles.pageHeroSub}>{hero.subtitle}</p>
            <h1 className={styles.pageHeroTitle}>{hero.title}</h1>
          </div>
        </div>
      )}

      {/* ── Fixed navbar ── */}
      <header
        ref={headerRef}
        className={`${styles.header} ${isScrolled ? styles.headerScrolled : styles.headerTransparent}`}
      >
        <div className={styles.container}>

          {/* Logo — both images always in DOM; CSS shows the correct one */}
          <Link href="/" className={styles.logo} onClick={close}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://media.raihsuite.com/RS0008/web/logo/logo-white.png"
              alt="Wara Bathware"
              className={`${styles.logoImg} ${isScrolled ? styles.logoHidden : ''}`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://media.raihsuite.com/RS0008/web/logo/blue-logo.png"
              alt="Wara Bathware"
              className={`${styles.logoImg} ${!isScrolled ? styles.logoHidden : ''}`}
              aria-hidden="true"
            />
          </Link>

          {/* Desktop nav — hidden on mobile */}
          <nav className={styles.desktopNav}>
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={[
                  styles.navLink,
                  !isScrolled ? styles.navLinkLight : '',
                  pathname === href ? styles.navLinkActive : '',
                ].join(' ')}
              >
                {label}
                <span className={styles.navUnderline} />
              </Link>
            ))}
          </nav>

          {/* Hamburger — mobile only */}
          <button
            className={[
              styles.burger,
              menuOpen ? styles.burgerOpen : '',
              !isScrolled ? styles.burgerLight : '',
            ].join(' ')}
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>

        {/* ── Mobile dropdown nav ── */}
        {mounted && (
          <div className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ''}`}>
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`${styles.mobileNavLink} ${pathname === href ? styles.mobileNavLinkActive : ''}`}
                onClick={close}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Backdrop */}
      {mounted && menuOpen && (
        <div
          className={styles.mobileBackdrop}
          role="button"
          tabIndex={0}
          onClick={close}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); close(); } }}
          aria-label="Close menu"
        />
      )}
    </>
  );
}
