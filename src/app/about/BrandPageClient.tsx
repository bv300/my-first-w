'use client';

import { useRef, useState, useEffect } from 'react';
import { Gem, Paintbrush, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import About from '@/components/About/About';
import Directors from '@/components/Directors/Directors';

/* ─── hooks ─── */
function useReveal(threshold = 0.14) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, on };
}

/* ─── data ─── */
const VALUES = [
  {
    Icon: Gem,
    title: 'Uncompromising Quality',
    body: 'Every wash basin and water closet is cast from premium vitreous china, fired at 1200°C for a surface that resists stains, scratches, and the passage of time.',
  },
  {
    Icon: Paintbrush,
    title: 'Design Intelligence',
    body: 'Our collections draw from contemporary European and Japanese design movements — each piece a considered object that elevates the room around it.',
  },
  {
    Icon: ShieldCheck,
    title: 'Backed for Life',
    body: "Every WARA product ships with a comprehensive manufacturer's warranty and dedicated after-sales support. We stand behind every piece we make.",
  },
];

/* ─── styles ─── */

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,500&display=swap');

.ab-root{
  --ink:#0a1628;
  --cream:#edf5ff;          /* light blue page bg */
  --white:#f5f9ff;          /* slightly blue-tinted surface */
  --gold:#005aaa;           /* primary brand blue */
  --gold-light:#2677c2;     /* lighter blue accent */
  --border:#c2ddf5;         /* blue-tinted border */
  --mute:#4a6a8a;           /* blue-grey muted text */
  font-family:'DM Sans',sans-serif;
  background:var(--cream);
  color:var(--ink);
}

/* ── VALUES ── */
.ab-values{
  background:var(--white);
  padding:4rem 1.5rem;
}
.ab-values-head{
  text-align:center;
  margin-bottom:2.5rem;
}
.ab-eyebrow{
  font-size:.65rem;
  letter-spacing:.25em;
  text-transform:uppercase;
  color:var(--gold);
  font-weight:700;
}
.ab-h2{
  font-size:2rem;
  font-weight:700;
}
.ab-vals-grid{
  max-width:1000px;
  margin:0 auto;
  display:grid;
  grid-template-columns:1fr;
  gap:1.5rem;
}
@media(min-width:640px){
  .ab-vals-grid{ grid-template-columns:repeat(3,1fr); }
}
.ab-val-card{
  padding:1.8rem;
  border:1px solid var(--border);
  border-radius:14px;
  background:var(--cream);
}
.ab-val-icon{
  width:42px;height:42px;
  border-radius:10px;
  background:#005aaa;       /* brand blue icon bg */
  color:white;
  display:flex;align-items:center;justify-content:center;
  margin-bottom:1rem;
}
.ab-val-h3{ font-size:1rem;font-weight:700;margin-bottom:.5rem; }
.ab-val-p{ font-size:.85rem;color:var(--mute);line-height:1.7; }

/* ── DIRECTORS ── */
.ab-directors{
  padding:6rem 1.5rem;
  background:var(--cream);
  position:relative;
  overflow:hidden;
}
.ab-directors::before{
  content:'';
  position:absolute;
  top:-120px;right:-120px;
  width:500px;height:500px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(0,90,170,0.07) 0%,transparent 70%);
  pointer-events:none;
}
.ab-directors::after{
  content:'';
  position:absolute;
  bottom:-80px;left:-80px;
  width:380px;height:380px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(0,90,170,0.05) 0%,transparent 70%);
  pointer-events:none;
}

.ab-dir-head{
  text-align:center;
  margin-bottom:3.5rem;
  position:relative;z-index:1;
}
.ab-dir-eyebrow{
  font-size:.6rem;
  letter-spacing:.35em;
  text-transform:uppercase;
  color:var(--gold);
  font-weight:700;
  margin-bottom:.6rem;
}
.ab-dir-title{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(2rem,5vw,3rem);
  font-weight:600;
  color:var(--ink);
  letter-spacing:-0.02em;
  line-height:1.05;
  margin:0;
}
.ab-dir-rule{
  width:48px;height:2px;
  background:var(--gold);
  margin:1.25rem auto 0;
  border-radius:2px;
}

.ab-dir-grid{
  max-width:1000px;
  margin:0 auto;
  display:grid;
  grid-template-columns:1fr;
  gap:2rem;
  position:relative;z-index:1;
}
@media(min-width:720px){
  .ab-dir-grid{ grid-template-columns:repeat(2,1fr); gap:2.5rem; }
}

.ab-dir-card{
  position:relative;
  border-radius:20px;
  overflow:hidden;
  background:var(--white);
  border:1px solid var(--border);
  box-shadow:0 2px 12px rgba(0,90,170,0.07);
  transition:transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s cubic-bezier(.22,1,.36,1);
}
.ab-dir-card:hover{
  transform:translateY(-8px);
  box-shadow:0 28px 60px rgba(0,90,170,0.12);
}

/* blue accent top bar */
.ab-dir-card::before{
  content:'';
  position:absolute;
  top:0;left:0;right:0;
  height:3px;
  background:linear-gradient(90deg,#005aaa,#2677c2,#005aaa);
  z-index:2;
}

.ab-dir-img-wrap{
  position:relative;
  width:100%;
  aspect-ratio:4/3;
  overflow:hidden;
  background:#d6e9f8;
}
.ab-dir-img-wrap img{
  width:100%;height:100%;
  object-fit:cover;object-position:top center;
  display:block;
  transition:transform .6s cubic-bezier(.22,1,.36,1);
  filter:grayscale(8%);
}
.ab-dir-card:hover .ab-dir-img-wrap img{
  transform:scale(1.05);
  filter:grayscale(0%);
}

.ab-dir-img-wrap::after{
  content:'';
  position:absolute;
  bottom:0;left:0;right:0;
  height:55%;
  background:linear-gradient(to top,rgba(0,30,70,0.72) 0%,transparent 100%);
  pointer-events:none;
}

.ab-dir-img-label{
  position:absolute;
  bottom:1rem;left:1.25rem;
  z-index:3;
  pointer-events:none;
}
.ab-dir-img-name{
  font-family:'Cormorant Garamond',serif;
  font-size:1.35rem;
  font-weight:600;
  color:#fff;
  line-height:1.2;
  letter-spacing:-.01em;
}
.ab-dir-img-role{
  font-size:.62rem;
  font-weight:700;
  letter-spacing:.18em;
  text-transform:uppercase;
  color:#7ec4f8;            /* light blue role label */
  margin-top:.2rem;
}

.ab-dir-body{
  padding:1.5rem 1.5rem 1.75rem;
}
.ab-dir-quote-mark{
  font-family:'Cormorant Garamond',serif;
  font-size:3.5rem;
  line-height:.8;
  color:var(--gold);
  opacity:.35;
  margin-bottom:.25rem;
  display:block;
  user-select:none;
}
.ab-dir-quote{
  font-family:'Cormorant Garamond',serif;
  font-size:1.05rem;
  font-style:italic;
  color:var(--ink);
  line-height:1.75;
  margin:0;
  font-weight:500;
}

/* reveal animation */
.ab-dir-grid .ab-dir-card{
  opacity:0;
  transform:translateY(28px);
  transition:
    opacity .6s ease,
    transform .6s cubic-bezier(.22,1,.36,1),
    box-shadow .4s cubic-bezier(.22,1,.36,1);
}
.ab-dir-revealed .ab-dir-card:nth-child(1){
  opacity:1;transform:translateY(0);transition-delay:.1s;
}
.ab-dir-revealed .ab-dir-card:nth-child(2){
  opacity:1;transform:translateY(0);transition-delay:.25s;
}
.ab-dir-revealed .ab-dir-card:hover{
  transform:translateY(-8px) !important;
}

@media(max-width:480px){
  .ab-dir-img-wrap{ aspect-ratio:3/2; }
  .ab-dir-body{ padding:1.25rem; }
  .ab-dir-quote{ font-size:.95rem; }
}
`;

/* ── SECTION ANIMATIONS ── */
const sectionFadeStyles = `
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
  .section-fade-1 { animation: sectionFadeIn 0.7s ease-out 0.1s both; }
  .section-fade-2 { animation: sectionFadeIn 0.7s ease-out 0.3s both; }
  .section-fade-3 { animation: sectionFadeIn 0.7s ease-out 0.5s both; }
`;

export default function BrandPageClient() {
  const valR = useReveal(0.1);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <style dangerouslySetInnerHTML={{ __html: sectionFadeStyles }} />
      <div className="ab-root animate-fadeIn">
        <Header />

        {/* About Section */}
        <div className="section-fade-1">
          <About />
        </div>

        <div className="section-fade-2">
          <Directors />
        </div>

        {/* ── VALUES ── */}
        <section className="ab-values section-fade-3">
          <div ref={valR.ref as React.RefObject<HTMLDivElement>}>
            <div className="ab-values-head">
              <p className="ab-eyebrow">What We Stand For</p>
              <h2 className="ab-h2">The WARA Promise</h2>
            </div>
            <div className="ab-vals-grid">
              {VALUES.map((v, i) => (
                <div key={i} className="ab-val-card">
                  <div className="ab-val-icon">
                    <v.Icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="ab-val-h3">{v.title}</h3>
                  <p className="ab-val-p">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
