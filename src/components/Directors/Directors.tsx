'use client';
import { useEffect, useRef, useState } from 'react';
import './Directors.css';

const DIRECTORS = [
  {
    name: 'Shanavas ',
    title: 'Director',
    img: 'https://media.raihsuite.com/RS0008/web/about/Shanavas.png',
  },
  {
    name: 'Sabira Shanavas',
    title: 'Director',
    img: 'https://media.raihsuite.com/RS0008/web/Director/Sabira%20Shanavas.jpeg',
  },
];

export default function Directors() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="dir-section" ref={sectionRef}>
      <div className="dir-inner">
        <div className="dir-grid">

          {/* LEFT — text */}
          <div className="dir-content-col">
            <p className={`dir-eyebrow reveal-left delay-100 ${visible ? 'visible' : ''}`}>
              <span className="dir-eyebrow-dot" />
              Leadership Team
            </p>
            <h2 className={`dir-title reveal-left delay-200 ${visible ? 'visible' : ''}`}>
              Our <em>Directors</em>
            </h2>
            <p className={`dir-body reveal-left delay-300 ${visible ? 'visible' : ''}`}>
              Wara Bathware is led by a passionate team of visionaries who have dedicated
              over 15 years to transforming bathroom spaces across Kerala and beyond. Their
              combined expertise spans product design, supply chain excellence, and customer
              experience.
            </p>
            <p className={`dir-body reveal-left delay-350 ${visible ? 'visible' : ''}`}>
              Under their guidance, Wara has grown from a regional showroom into a trusted
              brand among architects, interior designers, and discerning homeowners —
              stocking the finest water closets, wash basins, fittings, and plumbing
              solutions under one roof.
            </p>
            <p className={`dir-body reveal-left delay-400 ${visible ? 'visible' : ''}`}>
              Their leadership philosophy is simple: never compromise on quality, always
              put the customer first, and keep pushing the boundaries of what premium
              bathware can look and feel like in an Indian home.
            </p>
          </div>

          {/* RIGHT — two photos side by side */}
          <div className="dir-photos-col">
            {DIRECTORS.map((d, i) => (
              <div
                key={i}
                className={`dir-card reveal delay-${i === 0 ? '300' : '400'} ${visible ? 'visible' : ''}`}
              >
                <div className="dir-photo-wrap">
                  {d.img ? (
                    <img src={d.img} alt={d.name} loading="lazy" />
                  ) : (
                    <div className="dir-placeholder">
                      <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="35" r="22" fill="#005aaa" opacity="0.45" />
                        <path d="M8 108c0-23.196 18.804-42 42-42s42 18.804 42 42" fill="#005aaa" opacity="0.3" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="dir-card-info">
                  <strong className="dir-card-name">{d.name}</strong>
                  <span className="dir-card-role">{d.title}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}