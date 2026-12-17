'use client';
import { useState } from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  category: string;
  name: string;
  price: string;
  items?: string;
  tag: string;
  tagColor: string;
  desc: string;
  features: string[];
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: '01',
    category: 'Full Package',
    name: 'Bathroom Full Set',
    price: '₹7,999',
    items: '25 Items Included',
    tag: 'Best Value',
    tagColor: '#e63946',
    desc: 'Complete 25-piece bathroom solution — WC pan, basin, chrome taps, shower head, angle valves, hose pipes, towel rail and all essential fittings. Everything you need in one package.',
    features: ['25-piece complete set', 'WC + basin included', 'Chrome finish fittings', 'Installation ready kit'],
    image: '/uploads/1772639200599_image.png',
  },
  {
    id: '02',
    category: 'Basin Vanity',
    name: 'Premium Basin Cabinet',
    price: 'Get Quote',
    tag: 'New Arrival',
    tagColor: '#3068AB',
    desc: 'Elegant teak wood-finish basin vanity unit with decorative round mirror, open display shelf and spacious under-basin storage cabinet. Model: CY-100.',
    features: ['Teak wood finish', 'Round decorative mirror', 'Under-basin storage', 'Wall-mounted design'],
    image: '/uploads/1772639242147_image.png',
  },
  {
    id: '03',
    category: 'Pipe Fittings',
    name: 'PVC Fittings Range',
    price: 'From ₹299',
    tag: 'Top Seller',
    tagColor: '#2a9d5c',
    desc: 'High-quality PVC fittings for all plumbing requirements. Leak-proof, corrosion-resistant and suitable for residential and commercial installations.',
    features: ['Leak-proof joints', 'Corrosion resistant', 'All sizes available', 'ISI certified'],
    image: 'https://media.raihsuite.com/RS0008/web/home/PVC%20Fittings.png',
  },
  {
    id: '04',
    category: 'Chrome Taps',
    name: 'Chrome Taps Collection',
    price: 'From ₹599',
    tag: 'Premium',
    tagColor: '#7c3aed',
    desc: 'Premium chrome-finished taps with precision engineering, ceramic cartridge and water-saving aerator. Built for long-term smooth performance.',
    features: ['Mirror chrome finish', 'Ceramic cartridge', 'Water saving aerator', '5-year warranty'],
    image: 'https://media.raihsuite.com/RS0008/web/home/Chrome%20Taps.png',
  },
];

export default function ProductCategories() {
  const [activeId, setActiveId] = useState<string>('01');
  const current = PRODUCTS.find(p => p.id === activeId)!;

  return (
    <section style={{ padding: '5rem 0', background: '#f8faff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(48,104,171,0.08)', border: '1px solid rgba(48,104,171,0.2)',
            color: '#3068AB', fontSize: '0.67rem', fontWeight: 700,
            letterSpacing: '0.13em', textTransform: 'uppercase',
            padding: '0.32rem 0.9rem', borderRadius: 50, marginBottom: '0.9rem',
          }}>
            <span style={{ width: 5, height: 5, background: '#3068AB', borderRadius: '50%', display: 'inline-block' }} />
            Our Categories
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 800, color: '#0f172a', lineHeight: 1.12, letterSpacing: '-0.025em', margin: 0 }}>
              Explore Our{' '}<span style={{ color: '#3068AB' }}>Collections</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.92rem', lineHeight: 1.7, maxWidth: 340, margin: 0 }}>
              Hover a category thumbnail to see the full product details instantly.
            </p>
          </div>
        </div>

        {/* ── Body: thumbs + detail ── */}
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'stretch', flexWrap: 'wrap' }}>

          {/* ── Thumbnail strip ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', flexShrink: 0, width: 100 }}>
            {PRODUCTS.map((p) => {
              const isActive = activeId === p.id;
              return (
                <button
                  key={p.id}
                  onMouseEnter={() => setActiveId(p.id)}
                  onClick={() => setActiveId(p.id)}
                  style={{
                    all: 'unset',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '0.875rem',
                    overflow: 'hidden',
                    border: `2px solid ${isActive ? '#3068AB' : 'rgba(48,104,171,0.12)'}`,
                    boxShadow: isActive ? '0 0 0 3px rgba(48,104,171,0.18), 0 8px 24px rgba(48,104,171,0.15)' : '0 2px 8px rgba(0,0,0,0.05)',
                    transform: isActive ? 'scale(1.05) translateX(4px)' : 'scale(1)',
                    transition: 'all 0.3s cubic-bezier(0.34,1.4,0.64,1)',
                    background: '#fff',
                  } as React.CSSProperties}
                >
                  {/* thumb image */}
                  <div style={{ width: '100%', height: 68, overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={p.image}
                      alt={p.category}
                      style={{
                        width: '100%', height: '100%', objectFit: 'cover',
                        transform: isActive ? 'scale(1.1)' : 'scale(1)',
                        transition: 'transform 0.5s ease',
                        display: 'block',
                      }}
                    />
                    {isActive && (
                      <div style={{ position: 'absolute', inset: 0, background: 'rgba(48,104,171,0.12)' }} />
                    )}
                    {/* active left bar */}
                    {isActive && (
                      <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 3, background: '#3068AB' }} />
                    )}
                  </div>
                  {/* label */}
                  <div style={{
                    padding: '0.38rem 0.4rem',
                    fontSize: '0.58rem', fontWeight: 700,
                    color: isActive ? '#3068AB' : '#64748b',
                    textAlign: 'center', lineHeight: 1.3,
                    letterSpacing: '0.04em', textTransform: 'uppercase',
                    background: isActive ? '#eef4fb' : '#fff',
                    transition: 'all 0.25s ease',
                  } as React.CSSProperties}>
                    {p.category}
                  </div>
                </button>
              );
            })}
          </div>

          {/* ── Detail panel ── */}
          <div style={{
            flex: 1, minWidth: 280,
            borderRadius: '1.5rem', overflow: 'hidden',
            background: '#ffffff',
            border: '1px solid rgba(48,104,171,0.1)',
            boxShadow: '0 4px 40px rgba(48,104,171,0.09)',
            display: 'flex', flexWrap: 'wrap',
          }}>

            {/* ── Left: image ── */}
            <div style={{
              flex: '1 1 260px', minHeight: 340, position: 'relative', overflow: 'hidden',
              background: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)',
            }}>
              <img
                key={current.id}
                src={current.image}
                alt={current.name}
                style={{
                  width: '100%', height: '100%', minHeight: 340,
                  objectFit: 'cover', objectPosition: 'center', display: 'block',
                  animation: 'pcFadeIn 0.45s ease',
                }}
              />
              {/* tag */}
              <div style={{
                position: 'absolute', top: '1.1rem', left: '1.1rem',
                background: current.tagColor, color: '#fff',
                fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.1em',
                textTransform: 'uppercase', padding: '0.28rem 0.75rem', borderRadius: 50,
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              } as React.CSSProperties}>
                {current.tag}
              </div>
              {/* price pill */}
              <div style={{
                position: 'absolute', bottom: '1.1rem', left: '1.1rem',
                background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(10px)',
                borderRadius: '0.875rem', padding: '0.6rem 1.1rem',
                border: '1px solid rgba(48,104,171,0.15)',
                boxShadow: '0 4px 20px rgba(48,104,171,0.12)',
              }}>
                <div style={{ fontSize: '0.58rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' as const }}>Starting from</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#3068AB', lineHeight: 1.1 }}>{current.price}</div>
                {current.items && (
                  <div style={{ fontSize: '0.62rem', color: '#e63946', fontWeight: 700, marginTop: 2 }}>{current.items}</div>
                )}
              </div>
              {/* number watermark */}
              <div style={{
                position: 'absolute', bottom: '1rem', right: '1rem',
                fontSize: '4rem', fontWeight: 900, color: 'rgba(48,104,171,0.1)',
                lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
              } as React.CSSProperties}>
                {current.id}
              </div>
            </div>

            {/* ── Right: content ── */}
            <div style={{
              flex: '1 1 240px',
              padding: '2rem 1.75rem',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div>
                {/* category pill */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  background: 'rgba(48,104,171,0.07)', color: '#3068AB',
                  fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em',
                  textTransform: 'uppercase', padding: '0.25rem 0.75rem', borderRadius: 50,
                  marginBottom: '0.85rem',
                } as React.CSSProperties}>
                  <span style={{ width: 4, height: 4, background: '#3068AB', borderRadius: '50%', display: 'inline-block' }} />
                  {current.category}
                </div>

                <h3 style={{
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.65rem)', fontWeight: 800,
                  color: '#0f172a', lineHeight: 1.2, letterSpacing: '-0.02em',
                  margin: '0 0 0.85rem',
                }}>
                  {current.name}
                </h3>

                <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.8, margin: '0 0 1.5rem' }}>
                  {current.desc}
                </p>

                {/* features */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.75rem' }}>
                  {current.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: '50%',
                        background: 'rgba(48,104,171,0.1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M1.5 5l2.5 2.5 4.5-5" stroke="#3068AB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: '#374151', fontWeight: 500 }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link href="/products" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  background: '#3068AB', color: '#fff',
                  padding: '0.65rem 1.35rem', borderRadius: '0.5rem',
                  fontWeight: 700, fontSize: '0.82rem', textDecoration: 'none',
                  letterSpacing: '0.02em',
                }}>
                  View Product
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M1 6.5h11M7 2l4.5 4.5L7 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <Link href="/contact" style={{
                  display: 'inline-flex', alignItems: 'center',
                  background: 'transparent', color: '#3068AB',
                  padding: '0.65rem 1.35rem', borderRadius: '0.5rem',
                  fontWeight: 700, fontSize: '0.82rem', textDecoration: 'none',
                  border: '1.5px solid rgba(48,104,171,0.3)',
                }}>
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── Footer CTA ── */}
        <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
          <Link href="/products" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
            background: '#3068AB', color: '#fff',
            padding: '0.78rem 2.2rem', borderRadius: '0.625rem',
            fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', letterSpacing: '0.02em',
          }}>
            View All Products
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M1 7.5h13M9 2l6 5.5L9 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

      </div>

      <style>{`
        @keyframes pcFadeIn {
          from { opacity: 0; transform: scale(1.04); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}