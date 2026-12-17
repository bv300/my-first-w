'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'next/navigation';
import { ChevronRight, ArrowRight, X } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header/Header';
import SectionLoader from '@/components/SectionLoader/SectionLoader';
import Footer from '@/components/Footer/Footer';

import { Product, ALL_PRODUCTS } from './productsData';

const CATEGORIES = ['Water Closet', 'Wash Basin', 'Motors', 'PVC Pipes & Tap', 'Bathroom Fittings', 'Wash Basin Cabinet'] as const;
type Category = typeof CATEGORIES[number];

const INITIAL = 20;
const BATCH = 20;

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,500&display=swap');

  :root {
    --ink: #0f0e0d;
    --ink-mute: #8c8680;
    --cream: #faf8f5;
    --warm-white: #ffffff;
    --border: #e8e4de;
    --accent: #b5935a;
    --card-radius: 12px;
  }

  .pp-root {
    background: var(--cream);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    font-family: 'DM Sans', sans-serif;
  }
  .pp-root *, .pp-root *::before, .pp-root *::after { box-sizing: border-box; }

  /* ── TAB NAV ── */
  .pp-tabnav {
    background: var(--warm-white);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: var(--header-height, 56px);
    z-index: 20;
  }
  .pp-tabnav-inner {
    max-width: 1300px;
    margin: 0 auto;
    display: flex;
    padding: 0 1.5rem;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .pp-tabnav-inner::-webkit-scrollbar { display: none; }
  .pp-tabnav-btn {
    flex: 1;
    max-width: 220px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    padding: 1rem 1.5rem 0.9rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink-mute);
    background: none;
    border: none;
    border-bottom: 3px solid transparent;
    cursor: pointer;
    transition: color 0.2s, border-color 0.2s;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .pp-tabnav-btn:hover { color: var(--ink); }
  .pp-tabnav-btn.active { color: var(--ink); border-bottom-color: var(--accent); }

  /* ── PANELS ── */
  .pp-panel { display: none; }
  .pp-panel.active { display: block; }

  /* ── SECTION HEADER ── */
  .pp-section-head { padding: 3rem 0 1.75rem; }
  .pp-section-eyebrow {
    font-size: 0.6rem; font-weight: 700; letter-spacing: 0.35em;
    text-transform: uppercase; color: var(--accent); margin: 0 0 0.6rem;
  }
  .pp-section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 5vw, 3rem); font-weight: 600;
    color: var(--ink); letter-spacing: -0.02em; line-height: 1.05; margin: 0 0 0.5rem;
  }
  .pp-section-meta {
    display: flex; align-items: center; gap: 0.75rem;
    font-size: 0.75rem; color: var(--ink-mute); font-weight: 500;
  }
  .pp-section-rule { width: 100%; height: 1px; background: var(--border); margin: 1.5rem 0 0; }

  /* ── GRID ── */
  .pp-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

  /* ── CARD ── */
  .pp-card {
    position: relative; background: var(--warm-white);
    border-radius: var(--card-radius); overflow: hidden;
    cursor: pointer;
    box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    transition: transform 0.4s cubic-bezier(.22,1,.36,1), box-shadow 0.4s cubic-bezier(.22,1,.36,1);
    border: 1px solid var(--border);
  }
  .pp-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 24px 48px rgba(0,0,0,0.10), 0 8px 16px rgba(0,0,0,0.06);
  }
  .pp-card-img-wrap {
    position: relative; width: 100%; aspect-ratio: 1 / 1;
    background: #f5f3f0; overflow: hidden;
  }
  .pp-card-img-wrap img {
    width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform 0.6s cubic-bezier(.22,1,.36,1);
  }
  .pp-card:hover .pp-card-img-wrap img { transform: scale(1.06); }
  .pp-card-img-wrap::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.12) 100%);
    opacity: 0; transition: opacity 0.4s; pointer-events: none;
  }
  .pp-card:hover .pp-card-img-wrap::after { opacity: 1; }

  /* ── FLOATING BLACK TAG ── */
  .pp-tag {
    position: absolute; bottom: 0.7rem; left: 0.7rem;
    background: rgba(10,9,8,0.88);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    border-radius: 8px; padding: 0.55rem 0.75rem;
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: 0 6px 20px rgba(0,0,0,0.3);
    z-index: 4; pointer-events: none;
    max-width: calc(100% - 1.4rem);
    transition: transform 0.4s cubic-bezier(.22,1,.36,1);
  }
  .pp-card:hover .pp-tag { transform: translateY(-3px); }
  .pp-tag-model {
    font-size: 0.5rem; font-weight: 800; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--accent); margin-bottom: 0.18rem; line-height: 1;
  }
  .pp-tag-name {
    font-size: 0.78rem; font-weight: 600; color: #fff;
    line-height: 1.25; margin-bottom: 0.2rem;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .pp-tag-size {
    font-size: 0.56rem; color: rgba(255,255,255,0.45);
    font-weight: 500; letter-spacing: 0.04em;
    display: flex; align-items: center; gap: 0.3rem;
  }

  /* ── LIGHTBOX ── */
  .pp-lightbox {
    position: fixed; inset: 0; z-index: 1000;
    display: flex; align-items: center; justify-content: center;
    background: rgba(0,0,0,0.92);
    opacity: 0; pointer-events: none;
    transition: opacity 0.3s ease;
  }
  .pp-lightbox.open { opacity: 1; pointer-events: all; }

  .pp-lightbox-inner {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    position: relative;
  }
  .pp-lightbox-img-wrap {
    position: relative;
    width: min(82vw, 82vh);
    height: min(82vw, 82vh);
    overflow: hidden;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .pp-lightbox-img-wrap img {
    max-width: none;
    max-height: none;
    width: 100%; height: 100%;
    object-fit: contain;
    pointer-events: none;
    user-select: none;
  }

  .pp-lb-close {
    position: fixed;
    top: 1.25rem; right: 1.25rem;
    width: 48px; height: 48px;
    border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,0.25);
    background: rgba(15,14,13,0.80);
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    color: #fff; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, transform 0.18s, border-color 0.2s;
    z-index: 30;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
  }
  .pp-lb-close:hover {
    background: rgba(181,147,90,0.85);
    border-color: #b5935a;
    transform: scale(1.1) rotate(90deg);
  }

  .pp-lb-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 56px; height: 56px;
    border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,0.25);
    background: rgba(15,14,13,0.80);
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    color: #fff; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, transform 0.2s, border-color 0.2s;
    z-index: 30;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
  }
  .pp-lb-nav:hover {
    background: rgba(181,147,90,0.85);
    border-color: #b5935a;
    transform: translateY(-50%) scale(1.1);
  }
  .pp-lb-nav.prev { left: 1.5rem; }
  .pp-lb-nav.next { right: 1.5rem; }

  /* ── LOAD MORE ── */
  .pp-loadmore {
    display: flex; flex-direction: column; align-items: center;
    padding: 2.5rem 0 0.5rem; gap: 0.85rem;
  }
  .pp-loadmore-btn {
    display: inline-flex; align-items: center; gap: 0.5rem;
    padding: 0.8rem 2.25rem; border: 1.5px solid var(--ink);
    border-radius: 50px; background: transparent; color: var(--ink);
    font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 0.8rem;
    cursor: pointer; letter-spacing: 0.06em; text-transform: uppercase;
    transition: background 0.2s, color 0.2s;
  }
  .pp-loadmore-btn:hover { background: var(--ink); color: #fff; }
  .pp-all-shown {
    font-size: 0.72rem; color: var(--accent); font-weight: 600;
    display: flex; align-items: center; gap: 0.4rem;
  }

  /* ── CTA ── */
  .pp-cta {
    margin: 4rem 0 0; background: #005aaa; color: #fff;
    border-radius: 16px; padding: 3.5rem 2rem;
    text-align: center; position: relative; overflow: hidden;
  }
  .pp-cta::before {
    content: ''; position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 60% 60% at 80% 20%, rgba(181,147,90,0.18) 0%, transparent 70%),
      radial-gradient(ellipse 40% 40% at 20% 80%, rgba(181,147,90,0.10) 0%, transparent 70%);
    pointer-events: none;
  }
  .pp-cta h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.6rem, 4vw, 2.4rem); font-weight: 600;
    letter-spacing: -0.02em; margin: 0 0 0.6rem; position: relative;
  }
  .pp-cta p {
    font-size: 0.88rem; color: rgba(255,255,255,0.5);
    max-width: 360px; margin: 0 auto 1.75rem; line-height: 1.8; position: relative;
  }
  .pp-cta-btn {
    display: inline-flex; align-items: center; gap: 0.5rem;
    background: rgba(255, 255, 255, 0.12); color: #fff; padding: 0.85rem 2rem;
    border-radius: 50px; font-family: 'DM Sans', sans-serif;
    font-weight: 700; font-size: 0.82rem; text-decoration: none;
    letter-spacing: 0.05em; text-transform: uppercase;
    transition: opacity 0.2s, transform 0.2s; position: relative;
  }
  .pp-cta-btn:hover { opacity: 0.9; transform: translateY(-2px); }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) { .pp-grid { grid-template-columns: repeat(3, 1fr); gap: 12px; } }
  @media (max-width: 767px) {
    .pp-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .pp-section-head { padding: 1.75rem 0 1.1rem; }
    .pp-cta { border-radius: 12px; padding: 2.5rem 1.5rem; }
    .pp-tag { padding: 0.45rem 0.6rem; border-radius: 7px; }
    .pp-tag-name { font-size: 0.7rem; }
    .pp-tag-size { display: none; }
    .pp-lightbox-img-wrap { width: 95vw; height: 95vw; }
    .pp-lb-nav { width: 42px; height: 42px; }
    .pp-lb-nav.prev { left: 0.75rem; }
    .pp-lb-nav.next { right: 0.75rem; }
  }
  @media (max-width: 480px) {
    .pp-grid { grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .pp-card-img-wrap { aspect-ratio: 4/5; }
    .pp-tag { bottom: 0.5rem; left: 0.5rem; padding: 0.4rem 0.55rem; border-radius: 6px; }
    .pp-tag-model { font-size: 0.46rem; }
    .pp-tag-name { font-size: 0.65rem; -webkit-line-clamp: 1; }
    .pp-loadmore-btn { padding: 0.75rem 1.75rem; font-size: 0.75rem; }
    .pp-lightbox-img-wrap { width: 98vw; height: 70vw; }
  }
  @media (max-width: 360px) { .pp-grid { gap: 6px; } }

  /* ── Section Animations ── */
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
  .section-fade { animation: sectionFadeIn 0.7s ease-out 0.2s both; }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

function Lightbox({ src, onClose, onNext, onPrev }: { src: string; onClose: () => void; onNext?: () => void; onPrev?: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onKey = (e: KeyboardEvent) => { 
      if (e.key === 'Escape') onClose(); 
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNext, onPrev]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className="pp-lightbox open" onClick={onClose}>
      <button className="pp-lb-close" onClick={onClose} aria-label="Close lightbox">
        <X size={20} strokeWidth={2} />
      </button>

      {onPrev && (
        <button className="pp-lb-nav prev" onClick={(e) => { e.stopPropagation(); onPrev(); }} aria-label="Previous image">
          <ChevronRight size={24} strokeWidth={2} style={{ transform: 'rotate(180deg)' }} />
        </button>
      )}

      {onNext && (
        <button className="pp-lb-nav next" onClick={(e) => { e.stopPropagation(); onNext(); }} aria-label="Next image">
          <ChevronRight size={24} strokeWidth={2} />
        </button>
      )}

      <div className="pp-lightbox-inner" onClick={e => e.stopPropagation()}>
        <div className="pp-lightbox-img-wrap">
          <img src={src} alt="Product Close-up view" draggable={false} />
        </div>
      </div>
    </div>,
    document.body
  );
}

function ProductGrid({ products }: { products: Product[] }) {
  const [visible, setVisible] = useState(INITIAL);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loadingImages, setLoadingImages] = useState<Set<string>>(() => {
    const initialLoading = new Set<string>();
    for (let i = 0; i < Math.min(INITIAL, products.length); i++) {
      initialLoading.add(`${products[i].model}-${i}`);
    }
    return initialLoading;
  });

  const shown = products.slice(0, visible);
  const hasMore = visible < products.length;

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const handleNext = useCallback(() => {
    setLightboxIndex(prev => prev !== null ? (prev + 1) % products.length : null);
  }, [products.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex(prev => prev !== null ? (prev - 1 + products.length) % products.length : null);
  }, [products.length]);

  const handleImageLoad = (imageKey: string) => {
    setLoadingImages(prev => {
      const newSet = new Set(prev);
      newSet.delete(imageKey);
      return newSet;
    });
  };

  return (
    <>
      {lightboxIndex !== null && (
        <Lightbox 
          src={products[lightboxIndex].image.trim()} 
          onClose={closeLightbox} 
          onNext={products.length > 1 ? handleNext : undefined}
          onPrev={products.length > 1 ? handlePrev : undefined}
        />
      )}

      {loadingImages.size > 0 && <SectionLoader isLoading={true} />}

      <div className="pp-grid">
        {shown.map((product, idx) => {
          const imageKey = `${product.model}-${idx}`;
          const isLoading = loadingImages.has(imageKey);

          return (
            <div
              key={imageKey}
              className="pp-card"
              onClick={() => openLightbox(idx)}
            >
              <div className="pp-card-img-wrap">
                {isLoading && (
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#f5f3f0',
                    zIndex: 1
                  }}>
                    <div style={{
                      animation: 'spin 1s linear infinite',
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      borderWidth: '2px',
                      borderStyle: 'solid',
                      borderColor: '#b5935a transparent #b5935a transparent'
                    }}></div>
                  </div>
                )}
                <img
                  src={product.image.trim()}
                  alt={`WARA ${product.subCategory} - Model ${product.model} - ${product.name}`}
                  loading="lazy"
                  onLoad={() => handleImageLoad(imageKey)}
                  style={{ opacity: isLoading ? 0 : 1 }}
                />
                <div className="pp-tag">
                  <div className="pp-tag-model">{product.model}</div>
                  <div className="pp-tag-name">{product.name}</div>
                  <div className="pp-tag-size">
                    <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                      <rect x="0.5" y="0.5" width="9" height="9" rx="1.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                    </svg>
                    {product.size}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pp-loadmore">
        {hasMore && (
          <button
            className="pp-loadmore-btn"
            onClick={() => {
              const newIndex = visible + BATCH;
              setLoadingImages(prev => {
                const newSet = new Set(prev);
                for (let i = visible; i < Math.min(newIndex, products.length); i++) {
                  newSet.add(`${products[i].model}-${i}`);
                }
                return newSet;
              });
              setVisible(v => Math.min(products.length, v + BATCH));
            }}
          >
            Load More <ChevronRight size={13} strokeWidth={2.5} />
          </button>
        )}
        {!hasMore && products.length > INITIAL && (
          <span className="pp-all-shown">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="6" r="5.5" stroke="currentColor" />
              <path d="M3.5 6l2 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All products shown
          </span>
        )}
      </div>
    </>
  );
}

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const paramCat = searchParams.get('category') as Category | null;
  const [activeTab, setActiveTab] = useState<Category>(
    paramCat && (CATEGORIES as readonly string[]).includes(paramCat) ? paramCat : 'Water Closet'
  );

  useEffect(() => {
    const cat = searchParams.get('category') as Category | null;
    if (cat && (CATEGORIES as readonly string[]).includes(cat)) {
      setActiveTab(cat);
    }
  }, [searchParams]);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [activeTab]);

  const wcProducts = ALL_PRODUCTS.filter(p => p.subCategory === 'Water Closet');
  const wbProducts = ALL_PRODUCTS.filter(p => p.subCategory === 'Wash Basin');
  const mtProducts = ALL_PRODUCTS.filter(p => p.subCategory === 'Motors');
  const pvProducts = ALL_PRODUCTS.filter(p => p.subCategory === 'PVC Pipes & Tap');
  const bfProducts = ALL_PRODUCTS.filter(p => p.subCategory === 'Bathroom Fittings');
  const wbcProducts = ALL_PRODUCTS.filter(p => p.subCategory === 'Wash Basin Cabinet');

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="pp-root animate-fadeIn">
        <Header />

        <nav className="pp-tabnav" aria-label="Product categories">
          <div className="pp-tabnav-inner">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`pp-tabnav-btn ${activeTab === cat ? 'active' : ''}`}
                onClick={() => setActiveTab(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </nav>

        <main style={{ flex: 1 }}>
          <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 1.25rem 4rem' }} className="section-fade">

            <div className={`pp-panel ${activeTab === 'Water Closet' ? 'active' : ''}`}>
              <div className="pp-section-head">
                <p className="pp-section-eyebrow">Collection</p>
                <h2 className="pp-section-title">Water Closet</h2>
                <p className="pp-section-meta"><span>Wara Bathware</span></p>
                <div className="pp-section-rule" />
              </div>
              <ProductGrid products={wcProducts} />
            </div>

            <div className={`pp-panel ${activeTab === 'Wash Basin' ? 'active' : ''}`}>
              <div className="pp-section-head">
                <p className="pp-section-eyebrow">Collection</p>
                <h2 className="pp-section-title">Wash Basin</h2>
                <p className="pp-section-meta"><span>Wara Bathware</span></p>
                <div className="pp-section-rule" />
              </div>
              <ProductGrid products={wbProducts} />
            </div>

            <div className={`pp-panel ${activeTab === 'Motors' ? 'active' : ''}`}>
              <div className="pp-section-head">
                <p className="pp-section-eyebrow">Collection</p>
                <h2 className="pp-section-title">Motors</h2>
                <p className="pp-section-meta"><span>Wara Bathware</span></p>
                <div className="pp-section-rule" />
              </div>
              <ProductGrid products={mtProducts} />
            </div>

            <div className={`pp-panel  ${activeTab === 'PVC Pipes & Tap' ? 'active' : ''}`}>
              <div className="pp-section-head">
                <p className="pp-section-eyebrow">Collection</p>
                <h2 className="pp-section-title">PVC Pipes & Tap</h2>
                <p className="pp-section-meta"><span>Wara Bathware</span></p>
                <div className="pp-section-rule" />
              </div>
              <ProductGrid products={pvProducts} />
            </div>

            <div className={`pp-panel ${activeTab === 'Bathroom Fittings' ? 'active' : ''}`}>
              <div className="pp-section-head">
                <p className="pp-section-eyebrow">Collection</p>
                <h2 className="pp-section-title">Bathroom Fittings</h2>
                <p className="pp-section-meta"><span>Wara Bathware</span></p>
                <div className="pp-section-rule" />
              </div>
              <ProductGrid products={bfProducts} />
            </div>

            <div className={`pp-panel ${activeTab === 'Wash Basin Cabinet' ? 'active' : ''}`}>
              <div className="pp-section-head">
                <p className="pp-section-eyebrow">Collection</p>
                <h2 className="pp-section-title">Wash Basin Cabinet</h2>
                <p className="pp-section-meta"><span>Wara Bathware</span></p>
                <div className="pp-section-rule" />
              </div>
              <ProductGrid products={wbcProducts} />
            </div>

            <div className="pp-cta">
              <h2>Need a Custom Quote?</h2>
              <p>Exclusive pricing on bulk orders — reach out and our team will put together a package for you.</p>
              <Link href="/contact" className="pp-cta-btn">
                Request Quote <ArrowRight size={14} strokeWidth={2.5} />
              </Link>
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default function ProductsPageClient() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#faf8f5' }} />}>
      <ProductsPageContent />
    </Suspense>
  );
}
