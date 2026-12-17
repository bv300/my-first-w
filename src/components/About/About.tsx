'use client';
import { useEffect, useRef, useState } from 'react';
import { Hammer, SmilePlus, Gem, Paintbrush, ShieldCheck, Star } from 'lucide-react';
import './About.css';

function useCountUp(target: number, duration = 2200, active = false): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, active]);
  return count;
}

const STATS = [
  { Icon: Hammer,    value: 840,  suffix: '+', label: 'Projects Done',    desc: 'From intimate residential to large-scale commercial, delivered with precision.' },
  { Icon: SmilePlus, value: 1200, suffix: '+', label: 'Happy Clients',    desc: 'Thousands of satisfied homeowners and designers trust Wara for every project.' },
];

const FEATURES = [
  { Icon: Gem,         title: 'Premium Quality',  desc: 'Every fitting and fixture is sourced from international-grade materials — engineered for longevity and timeless beauty.' },
  { Icon: Paintbrush,  title: 'Design-Forward',   desc: 'Our curated collections draw from contemporary European and Asian design movements for every interior style.' },
  { Icon: ShieldCheck, title: 'Warranty Backed',  desc: "Every Wara product ships with a comprehensive manufacturer's warranty and dedicated after-sales support." },
];

function StatCard({ Icon, value, suffix, label, desc, active, visible, delay }: {
  Icon: React.ElementType; value: number; suffix: string; label: string;
  desc: string; active: boolean; visible: boolean; delay: string;
}) {
  const count = useCountUp(value, 2200, active);
  return (
    <div className={`stat-card reveal ${delay} ${visible ? 'visible' : ''}`}>
      <span className="stat-icon"><Icon size={20} strokeWidth={1.6} /></span>
      <span className="stat-value">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
      <div className="stat-bar" />
      <p className="stat-desc">{desc}</p>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible,     setVisible]     = useState(false);
  const [countActive, setCountActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); setCountActive(true); } },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const delays = ['delay-200', 'delay-300', 'delay-400'] as const;

  return (
    <section className="about-section" ref={sectionRef}>
      <div className="about-inner">
        <div className="about-grid">

          {/* LEFT */}
          <div className="about-left-col">
            <div className={`about-image-col reveal-left ${visible ? 'visible' : ''}`}>

              <div className="about-dot-grid" />
              <div className="about-image-frame" />

              {/* Main image */}
              <div className="about-image-wrap">
                <div className="about-image-wrap-inner">
                  <img
                    src="https://media.raihsuite.com/RS0008/web/about/card-about.png"
                    alt="WARA Bathware Showroom displaying premium closets, basins, and plumbing fixtures in Pandikkad, Kerala"
                  />
                </div>

                {/* Badge: yellow stars + white text over dark gradient */}
                <div className="about-image-badge">
                  <div className="badge-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="#f0a500" color="#f0a500" />
                    ))}
                  </div>
                  <div className="badge-text-row">
                    <span className="badge-desc">Trusted Bathware Brand</span>
                  </div>
                </div>
              </div>

              {/* Secondary pill image */}
              <div className="ab-secondary-wrap">
                <div className="ab-secondary-inner">
                  <img
                    src="https://media.raihsuite.com/RS0008/web/about/about-home1.png"
                    alt="WARA premium designer wash basin and bathroom cabinet fittings installation"
                  />
                </div>
              </div>

            </div>

            {/* Features */}
            <div className={`about-features reveal delay-500 ${visible ? 'visible' : ''}`}>
              {FEATURES.map((f) => (
                <div className="feature-row" key={f.title}>
                  <div className="feature-icon-wrap"><f.Icon size={17} strokeWidth={1.6} /></div>
                  <div className="feature-text">
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="about-content-col">
            <p className={`about-eyebrow reveal-right delay-100 ${visible ? 'visible' : ''}`}>
              <span className="about-eyebrow-dot" />
              About Wara Bathware
            </p>
            <h2 className={`about-title reveal-right delay-200 ${visible ? 'visible' : ''}`}>
              Trusted by Thousands,<br /><em>Built to Last</em>
            </h2>
            <p className={`about-body reveal-right delay-300 ${visible ? 'visible' : ''}`}>
              From premium fittings to designer basins, Wara Bathware has been redefining
              bathroom solutions with quality, innovation, and uncompromising style. Every
              product is crafted with precision — because your bathroom deserves the best.
            </p>
            <p className={`about-body reveal-right delay-350 ${visible ? 'visible' : ''}`}>
              Founded on the belief that exceptional design should be accessible to every
              homeowner, Wara has grown into a trusted name among architects, interior
              designers, and discerning clients who refuse to settle.
            </p>
            <p className={`about-body reveal-right delay-400 ${visible ? 'visible' : ''}`}>
              Beyond the product, we offer end-to-end support: from consultation
              and space planning to installation guidance and after-sales care. When you
              choose Wara, you are investing in a bathroom experience built to stand the test of time.
            </p>
            <div className={`about-stats reveal delay-500 ${visible ? 'visible' : ''}`}>
              {STATS.map((s, i) => (
                <StatCard key={s.label} {...s} active={countActive} visible={visible} delay={delays[i]} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
