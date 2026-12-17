'use client';
import { useEffect, useRef, useState } from 'react';
import './Testimonial.css';

// ─── Inline SVG icons ─────────────────────────────────────────────────────────
const StarIcon = ({ filled = true }: { filled?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

// QuoteIcon removed — unused

// ─── Types ────────────────────────────────────────────────────────────────────
interface Review {
  name: string;
  role: string;
  text: string;
  rating: number;
  initials: string;
  color: string;
}

// ─── Review data ──────────────────────────────────────────────────────────────
const REVIEWS: Review[] = [
  {
    name: 'Fathima Zahra',
    role: 'Interior Designer',
    initials: 'FZ',
    color: '#3068AB',
    rating: 5,
    text: 'Wara Bathware transformed my client\'s bathroom completely. The quality of the chrome taps is outstanding — still gleaming after two years of daily use.',
  },
  {
    name: 'Anshif sifu',
    role: 'Homeowner, Dubai',
    initials: 'AS',
    color: '#1e7a4e',
    rating: 5,
    text: 'I ordered the premium plumbing set for my villa renovation. Delivery was fast and installation was seamless. Absolutely worth every penny.',
  },
  {
    name: 'Nihal VK',
    role: 'Property Developer',
    initials: 'NK',
    color: '#8b3a9e',
    rating: 5,
    text: 'We\'ve fitted over 40 apartments with Wara products. Zero defects, consistent quality, and the design range keeps our buyers impressed every time.',
  },
  {
    name: 'Faisal Ahamed',
    role: 'Architect',
    initials: 'FA',
    color: '#b8420a',
    rating: 5,
    text: 'The modern basin collection is exactly what I needed for a high-end project. Clean lines, solid build — clients always ask where we source them.',
  },
  {
    name: 'Rahees EK',
    role: 'Homeowner, Malappuram',
    initials: 'RE',
    color: '#0e6a72',
    rating: 5,
    text: 'Customer service was incredible. They helped me pick the right PVC fittings for my bathroom renovation and the result looks professional and clean.',
  },
  {
    name: 'Kaif KT',
    role: 'Contractor',
    initials: 'KT',
    color: '#3068AB',
    rating: 5,
    text: 'I\'ve worked with many bathware brands over 12 years. Wara stands out for durability and consistency. My go-to supplier for every project now.',
  },
  {
    name: 'Nishaj TS',
    role: 'Chartered Accountant',
    initials: 'NT',
    color: '#1e7a4e',
    rating: 5,
    text: 'We refitted 30 rooms with Wara chrome taps and basins. Guests frequently compliment the bathroom quality. Maintenance costs have dropped significantly.',
  },
  {
    name: 'Omar Hassan',
    role: 'Civil Engineer',
    initials: 'OH',
    color: '#8b3a9e',
    rating: 5,
    text: 'Specified Wara products for a commercial development. The technical specs are accurate and the installation team had zero complaints. Highly recommended.',
  },
];

// ─── Star rating ──────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="t-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} filled={i < rating} />
      ))}
    </div>
  );
}

// ─── Single card ──────────────────────────────────────────────────────────────
function TestimonialCard({ review }: { review: Review }) {
  return (
    <div className="t-card">
      <StarRating rating={review.rating} />
      <p className="t-text">{review.text}</p>
      <div className="t-author">
        <div
          className="t-avatar"
          style={{ background: `linear-gradient(135deg, ${review.color}, ${review.color}cc)` }}
        >
          {review.initials}
        </div>
        <div className="t-author-info">
          <strong>{review.name}</strong>
          <span>{review.role}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Testimonial section ──────────────────────────────────────────────────────
export default function Testimonial() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="testimonial-section" ref={ref}>
      <div className="testimonial-inner">

        {/* ── Header ── */}
        <div className={`testimonial-header t-reveal ${visible ? 'visible' : ''}`}>
          <p className="testimonial-eyebrow">
            <span className="testimonial-eyebrow-dot" />
            Customer Reviews
          </p>
          <h2 className="testimonial-title">
            What Our Clients <em>Say</em>
          </h2>
        </div>

        {/* ── Carousel ── */}
        <div className={`testimonial-carousel-outer t-reveal t-delay-2 ${visible ? 'visible' : ''}`}>
          <div className="testimonial-track">
            {/* First set */}
            <div className="testimonial-track-inner">
              {REVIEWS.map((r, i) => (
                <TestimonialCard key={`a-${i}`} review={r} />
              ))}
            </div>
            {/* Duplicate for seamless loop */}
            <div className="testimonial-track-inner">
              {REVIEWS.map((r, i) => (
                <TestimonialCard key={`b-${i}`} review={r} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom stats ── */}
        <div className={`testimonial-cta t-reveal t-delay-3 ${visible ? 'visible' : ''}`}>
          <div className="t-stat">
            <span className="t-stat-value">4.9★</span>
            <span className="t-stat-label">Average Rating</span>
          </div>
          <div className="t-divider" />
          <div className="t-stat">
            <span className="t-stat-value">1,200+</span>
            <span className="t-stat-label">Happy Clients</span>
          </div>
          <div className="t-divider" />
          <div className="t-stat">
            <span className="t-stat-value">98%</span>
            <span className="t-stat-label">Satisfaction Rate</span>
          </div>
        </div>

      </div>
    </section>
  );
}