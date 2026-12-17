/* eslint-disable import/order */
'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './Hero.module.css';
import { CheckCircle, Truck, ShieldCheck, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 0,
    bg: 'https://media.raihsuite.com/RS0008/web/home/modern-luxury-bathroom-interior.jpg',
    badge: 'Premium Bathware Solutions',
    titleLine1: 'Building',
    titleHighlight1: 'Stronger',
    titleLine2: '',
    titleHighlight2: 'Trust',
    features: [
      { icon: 'check', title: 'Quality Assured', text: 'ISO certified products' },
      { icon: 'truck', title: 'Fast Delivery',   text: 'Nationwide shipping' },
    ],
    titleStyle: 'classic',
  },
  {
    id: 1,
    bg: 'https://media.raihsuite.com/RS0008/web/home/modern-bathroom-with-blue-tile-glass-shower.jpg',
    badge: 'Engineered for Durability',
    titleLine1: 'Precision',
    titleHighlight1: 'Crafted',
    titleLine2: 'For Every',
    titleHighlight2: 'Space',
    features: [
      { icon: 'shield', title: 'Warranty Backed', text: '5-year guarantee' },
      { icon: 'star',   title: 'Top Rated',       text: '4.9 / 5 customer score' },
    ],
    titleStyle: 'editorial',
  },
  {
    id: 2,
    bg: 'https://media.raihsuite.com/RS0008/web/home/carouselwara.png',
    badge: 'Trusted Since 2023',
    titleLine1: 'Your Vision,',
    titleHighlight1: 'Our',
    titleLine2: '',
    titleHighlight2: 'Expertise',
    features: [
      { icon: 'check', title: 'Custom Orders',  text: 'Tailored to your project' },
      { icon: 'truck', title: 'Project Support', text: 'Dedicated account team' },
    ],
    titleStyle: 'fluid',
  },
];

function FeatureIcon({ type }: { type: string }) {
  if (type === 'truck')  return <Truck       size={18} strokeWidth={2} />;
  if (type === 'shield') return <ShieldCheck size={18} strokeWidth={2} />;
  if (type === 'star')   return <Star        size={18} strokeWidth={2} />;
  return <CheckCircle size={18} strokeWidth={2} />;
}

export default function Hero() {
  const [active, setActive]       = useState(0);
  const [prev,   setPrev]         = useState<number | null>(null);
  const [dir,    setDir]          = useState<'next' | 'prev'>('next');
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (idx: number, direction: 'next' | 'prev' = 'next') => {
      if (animating || idx === active) return;
      setDir(direction);
      setPrev(active);
      setActive(idx);
      setAnimating(true);
      setTimeout(() => { setPrev(null); setAnimating(false); }, 700);
    },
    [active, animating]
  );

  const next = useCallback(() => goTo((active + 1) % SLIDES.length, 'next'), [active, goTo]);
  const back = useCallback(() => goTo((active - 1 + SLIDES.length) % SLIDES.length, 'prev'), [active, goTo]);

  useEffect(() => {
    const t = setInterval(next, 3500);
    return () => clearInterval(t);
  }, [next]);

  const slide = SLIDES[active];

  return (
    <section className={styles.section}>
      {/* Slide backgrounds */}
      {SLIDES.map((s, i) => {
        const descriptions = [
          'Modern luxury bathroom interior with WARA designer wash basin and bathroom fittings',
          'Modern clean bathroom with blue tiles and glass shower displaying WARA water closet and faucets',
          'WARA Bathware premium plumbing fixtures, CPVC pipes, and closet catalog'
        ];
        return (
          <div
            key={s.id}
            role="img"
            aria-label={descriptions[s.id] || s.badge}
            className={`${styles.slideBg} ${i === active ? styles.slideBgActive : ''} ${
              i === prev ? styles.slideBgPrev : ''
            } ${dir === 'prev' ? styles.dirPrev : ''}`}
            style={{ backgroundImage: `url('${s.bg}')` }}
          />
        );
      })}

      {/* Overlay */}
      <div className={styles.overlay} />

      {/* Background blobs */}
      <div className={styles.bgDecorations}>
        <div className={styles.bgCircle1} />
        <div className={styles.bgCircle2} />
      </div>

      <div className={styles.container}>
        {/* LEFT decorative — desktop only */}
        <div className={styles.leftSide}>
          <div className={styles.decorShape} />
        </div>

        {/* RIGHT content */}
        <div className={styles.content}>
          <h1
            className={`${styles.title} ${styles[`title_${slide.titleStyle}` as keyof typeof styles]}`}
            data-slide={active}
          >
            {slide.titleLine1 && <>{slide.titleLine1}{' '}</>}
            <span className={styles.highlight}>{slide.titleHighlight1}</span>
            {slide.titleLine2 ? (
              <><br />{slide.titleLine2}{' '}</>
            ) : (
              <br />
            )}
            <span className={styles.highlight}>{slide.titleHighlight2}</span>
          </h1>

          <div className={styles.features} data-slide={active}>
            {slide.features.map((f) => (
              <div className={styles.feature} key={f.title}>
                <div className={styles.featureIcon}>
                  <FeatureIcon type={f.icon} />
                </div>
                <div style={{ minWidth: 0, overflow: 'hidden' }}>
                  <div className={styles.featureTitle}>{f.title}</div>
                  <div className={styles.featureText}>{f.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Carousel controls */}
      <div className={styles.carouselControls}>
        <button className={styles.arrowBtn} onClick={back} aria-label="Previous slide">
          <ChevronLeft size={18} />
        </button>

        <div className={styles.dots}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              onClick={() => goTo(i, i > active ? 'next' : 'prev')}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button className={styles.arrowBtn} onClick={next} aria-label="Next slide">
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
