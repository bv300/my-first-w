'use client';
import React, { useState, useRef, useLayoutEffect, useCallback } from 'react';

type Product = {
  img: string;
  desc?: string;
  name: string;
  tag: string;
};

const products: Product[] = [
  {
    img: 'https://media.raihsuite.com/RS0008/web/our-product/small-bathroom-with-modern-design-style.png',
    name: 'Aria One-Piece',
    tag: 'Closet',
    desc: 'Elegant one-piece design with a quiet-close seat and water-saving dual flush.',
  },
  {
    img: 'https://media.raihsuite.com/RS0008/web/our-product/wara-our-product.png',
    name: 'Levita Wall-Hung',
    tag: 'Closet',
    desc: 'Wall-hung WC for a floating, modern look — easy to clean and space-saving.',
  },
  {
    img: 'https://media.raihsuite.com/RS0008/web/about/motor-water.png',
    name: 'Solido Classic',
    tag: 'Closet',
    desc: 'Classic two-piece closet built for durability and effortless maintenance.',
  },
  {
    img: 'https://media.raihsuite.com/RS0008/web/about/pvc%26tap.png',
    name: 'Tapline Fixtures',
    tag: 'Fittings',
    desc: 'Stylish fixtures combining form and function for premium bathrooms.',
  },
  {
    img: 'https://media.raihsuite.com/RS0008/web/about/3d-rendering-classic-interior.jpg',
    name: 'Velour Basin',
    tag: 'Basins',
    desc: 'Contemporary basin designs crafted for understated luxury.',
  },
  {
    img: 'https://media.raihsuite.com/RS0008/web/about/bathroom-fittings.png',
    name: 'Lumin Series',
    tag: 'Fittings',
    desc: 'Polished finish with smooth lines — a statement piece for any bathroom.',
  },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Jost:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.gw {
  font-family: 'Jost', sans-serif;
  background: #ffffff;
  min-height: 100vh;
  padding: 4rem 1.25rem 5rem;
  position: relative;
}

.gw-head {
  max-width: 680px;
  margin: 0 auto 1.5rem;
  text-align: center;
}

.gw-overline {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.38em;
  text-transform: uppercase;
  color: #005aaa;
  margin-bottom: 1.1rem;
}
.gw-overline::before,
.gw-overline::after {
  content: '';
  display: block;
  width: 28px;
  height: 1px;
  background: #005aaa;
  opacity: 0.5;
}

.gw-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2rem, 6vw, 3.4rem);
  font-weight: 700;
  color: #0f0e0d;
  line-height: 1.08;
  letter-spacing: -0.01em;
  margin-bottom: 1.1rem;
}
.gw-title em {
  font-style: italic;
  color:#005aaa;
}

.gw-sub {
  font-size: 0.88rem;
  font-weight: 300;
  color: rgba(15,14,13,0.5);
  line-height: 1.8;
  letter-spacing: 0.02em;
  margin-bottom: 0.85rem;
}

.gw-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: #005aaa;
  margin-bottom: 2.5rem;
  background: rgba(0,90,170,0.06);
  padding: 0.45rem 1.1rem;
  border-radius: 50px;
  border: 1px solid rgba(0,90,170,0.15);
}

.gw-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  max-width: 1100px;
  margin: 0 auto;
}

.gw-slot {
  position: relative;
  aspect-ratio: 3 / 4;
}

.gw-card {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  overflow: visible;
  cursor: pointer;
  background: #f0f4f8;
  box-shadow: 0 4px 20px rgba(0,90,170,0.08);
  will-change: transform;
}

.gw-card.flipping {
  transition: transform 0.58s cubic-bezier(0.34, 1.28, 0.64, 1),
              box-shadow 0.38s ease !important;
}

.gw-card-inner {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  overflow: hidden;
}

.gw-card.is-selected {
  box-shadow:
    0 0 0 3px #005aaa,
    0 20px 50px rgba(0,90,170,0.28);
  z-index: 10;
}

.gw-card.is-selected::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 22px;
  border: 2px solid rgba(0,90,170,0.45);
  animation: pulse-ring 1.5s ease-out infinite;
  pointer-events: none;
}
@keyframes pulse-ring {
  0%   { transform: scale(1);    opacity: 0.9; }
  70%  { transform: scale(1.07); opacity: 0;   }
  100% { transform: scale(1.07); opacity: 0;   }
}

.gw-card:not(.is-selected):hover {
  box-shadow: 0 20px 50px rgba(0,90,170,0.15), 0 0 0 1.5px rgba(0,90,170,0.2);
}
.gw-card:not(.is-selected):hover .gw-img {
  transform: scale(1.06);
  filter: brightness(0.58) saturate(0.8);
}
.gw-card:not(.is-selected):hover .gw-overlay {
  background: linear-gradient(to top, rgba(0,20,50,0.96) 0%, rgba(0,20,50,0.75) 50%, rgba(0,20,50,0.3) 80%, transparent 100%);
}
.gw-card:not(.is-selected):hover .gw-name { transform: translateY(-2px); }
.gw-card:not(.is-selected):hover .gw-desc { color: rgba(245,240,232,0.65); max-height: 5rem; }
.gw-card:not(.is-selected):hover .gw-divider { width: 100%; }

.gw-card.is-selected .gw-img {
  transform: scale(1.06);
  filter: brightness(0.55) saturate(0.75);
}
.gw-card.is-selected .gw-overlay {
  background: linear-gradient(to top, rgba(0,20,50,0.96) 0%, rgba(0,20,50,0.75) 50%, rgba(0,20,50,0.3) 80%, transparent 100%);
}
.gw-card.is-selected .gw-name { transform: translateY(-2px); }
.gw-card.is-selected .gw-desc { color: rgba(245,240,232,0.65); max-height: 5rem; }
.gw-card.is-selected .gw-divider { width: 100%; }

.gw-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 20;
  background: #005aaa;
  color: #fff;
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  padding: 0.26rem 0.62rem;
  border-radius: 50px;
  opacity: 0;
  transform: translateY(-5px) scale(0.88);
  transition: opacity 0.22s ease, transform 0.22s ease;
  pointer-events: none;
}
.gw-card.is-selected .gw-badge {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.gw-flash {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  background: rgba(0,90,170,0.28);
  opacity: 0;
  pointer-events: none;
  z-index: 18;
}
.gw-flash.active {
  animation: do-flash 0.5s ease forwards;
}
@keyframes do-flash {
  0%   { opacity: 0.55; }
  100% { opacity: 0; }
}

.gw-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.23,1,0.32,1), filter 0.5s ease;
  filter: brightness(0.72) saturate(0.9);
}

.gw-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0,20,50,0.92) 0%,
    rgba(0,20,50,0.5) 40%,
    rgba(0,20,50,0.1) 70%,
    transparent 100%
  );
  transition: background 0.4s ease;
  pointer-events: none;
}

.gw-bottom {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: 1.4rem 1.3rem 1.5rem;
  z-index: 2;
  pointer-events: none;
}

.gw-name {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1rem, 2.5vw, 1.22rem);
  font-weight: 700;
  color: #f5f0e8;
  line-height: 1.15;
  margin-bottom: 0.45rem;
  transform: translateY(0);
  transition: transform 0.4s cubic-bezier(0.23,1,0.32,1);
}

.gw-desc {
  font-size: 0.76rem;
  font-weight: 300;
  color: rgba(245,240,232,0);
  line-height: 1.7;
  max-height: 0;
  overflow: hidden;
  letter-spacing: 0.01em;
  transition: color 0.35s ease 0.05s, max-height 0.45s cubic-bezier(0.23,1,0.32,1);
}

.gw-divider {
  position: absolute;
  bottom: 0; left: 0;
  width: 0;
  height: 2.5px;
  background: linear-gradient(to right, #005aaa, #4da3ff, #005aaa);
  transition: width 0.5s cubic-bezier(0.23,1,0.32,1);
  border-radius: 0 0 18px 18px;
  pointer-events: none;
}

.gw-toast {
  position: fixed;
  bottom: 2.2rem;
  left: 50%;
  transform: translateX(-50%) translateY(80px);
  background: #005aaa;
  color: #fff;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  padding: 0.72rem 1.7rem;
  border-radius: 50px;
  box-shadow: 0 8px 30px rgba(0,90,170,0.35);
  z-index: 200;
  opacity: 0;
  transition: transform 0.42s cubic-bezier(0.34,1.4,0.64,1), opacity 0.3s ease;
  pointer-events: none;
  white-space: nowrap;
}
.gw-toast.visible {
  transform: translateX(-50%) translateY(0);
  opacity: 1;
}

@media (max-width: 900px) {
  .gw-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
}
@media (max-width: 540px) {
  .gw-grid { grid-template-columns: repeat(2, 1fr); gap: 0.75rem; }
  .gw-card, .gw-card-inner, .gw-divider { border-radius: 13px; }
  .gw-bottom { padding: 1rem 1rem 1.1rem; }
}
@media (max-width: 360px) {
  .gw-grid { grid-template-columns: 1fr; }
}
`;

export default function Gallery(): JSX.Element {
  const [cardOrder, setCardOrder] = useState<number[]>(() => products.map((_, i) => i));
  const [selected, setSelected] = useState<number | null>(null);
  const [flashSlots, setFlashSlots] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);

  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const prevRects = useRef<Map<number, DOMRect>>(new Map());
  const flipQueue = useRef<number[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const captureRects = () => {
    prevRects.current.clear();
    cardRefs.current.forEach((el, productIdx) => {
      prevRects.current.set(productIdx, el.getBoundingClientRect());
    });
  };

  const triggerToast = () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setShowToast(true);
    toastTimer.current = setTimeout(() => setShowToast(false), 2000);
  };

  const doSwap = useCallback((slotA: number, slotB: number) => {
    const prodA = cardOrder[slotA];
    const prodB = cardOrder[slotB];

    captureRects();
    flipQueue.current = [prodA, prodB];

    setFlashSlots([slotA, slotB]);
    setTimeout(() => setFlashSlots([]), 500);

    setCardOrder(prev => {
      const next = [...prev];
      [next[slotA], next[slotB]] = [next[slotB], next[slotA]];
      return next;
    });
    setSelected(null);
    triggerToast();
  }, [cardOrder]);

  useLayoutEffect(() => {
    if (flipQueue.current.length === 0) return;
    const targets = [...flipQueue.current];
    flipQueue.current = [];

    targets.forEach(productIdx => {
      const el = cardRefs.current.get(productIdx);
      if (!el) return;
      const oldRect = prevRects.current.get(productIdx);
      if (!oldRect) return;

      const newRect = el.getBoundingClientRect();
      const dx = oldRect.left - newRect.left;
      const dy = oldRect.top - newRect.top;

      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

      el.style.transition = 'none';
      el.style.transform = `translate(${dx}px, ${dy}px) scale(0.92)`;
      void el.offsetHeight;

      el.classList.add('flipping');
      el.style.transform = '';

      const done = () => {
        el.style.transition = '';
        el.classList.remove('flipping');
        el.removeEventListener('transitionend', done);
      };
      el.addEventListener('transitionend', done, { once: true });
    });
  }, [cardOrder]);

  const handleClick = useCallback((gridSlot: number) => {
    if (selected === null) {
      setSelected(gridSlot);
    } else if (selected === gridSlot) {
      setSelected(null);
    } else {
      doSwap(selected, gridSlot);
    }
  }, [selected, doSwap]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="gw">
        <div className="gw-head">
          <div className="gw-overline">Our Collection</div>
          <h2 className="gw-title">
            Highlights of <em>Our Products</em>
          </h2>
          <p className="gw-sub">
            Explore our curated collection of premium bathware and plumbing products.
          </p>
          <div className="gw-hint">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 16V4m0 0L3 8m4-4 4 4" /><path d="M17 8v12m0 0 4-4m-4 4-4-4" />
            </svg>
            Tap a card, then tap another to swap positions
          </div>
        </div>

        <div className="gw-grid">
          {cardOrder.map((productIdx, gridSlot) => {
            const item = products[productIdx];
            const isSelected = selected === gridSlot;
            const isFlashing = flashSlots.includes(gridSlot);

            return (
              <div key={gridSlot} className="gw-slot">
                <div
                  ref={el => {
                    if (el) cardRefs.current.set(productIdx, el);
                    else cardRefs.current.delete(productIdx);
                  }}
                  className={`gw-card${isSelected ? ' is-selected' : ''}`}
                  onClick={() => handleClick(gridSlot)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && handleClick(gridSlot)}
                  aria-label={`${item.name} — ${isSelected ? 'selected, click another card to swap' : 'click to select for swapping'}`}
                >
                  <div className="gw-card-inner">
                    <div className={`gw-flash${isFlashing ? ' active' : ''}`} />
                    <img className="gw-img" src={item.img} alt={item.name} loading="lazy" />
                    <div className="gw-overlay" />
                    <div className="gw-bottom">
                      <div className="gw-name">{item.name}</div>
                      {item.desc && <p className="gw-desc">{item.desc}</p>}
                    </div>
                    <div className="gw-divider" />
                  </div>
                  <span className="gw-badge">Selected</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`gw-toast${showToast ? ' visible' : ''}`}>
          ✦ Cards swapped
        </div>
      </div>
    </>
  );
}