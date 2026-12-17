'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '@/components/feedback/Alert';
import { useState } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { submitContact } from '@/lib/contact';

const ContactSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email'),
  mobile: z
    .string()
    .length(10, 'Enter a valid 10-digit mobile number')
    .regex(/^[0-9]+$/, 'Only digits are allowed'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactValues = z.infer<typeof ContactSchema>;

const CONTACT_INFO = [
  {
    Icon: MapPin,
    label: 'Address',
    value: '17/39 ABCD BUILDING, AL IRSHAD PLASA KARAYA MASJID COMBOUNT,KARAYA PANDIKKAD - 676521',
  },
  { Icon: Phone, label: 'Phone', value: '+91 80 8666 1300' },
  { Icon: Mail, label: 'Email', value: 'warabathware@gmail.com' },
];

const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.911353336943!2d76.22998677355714!3d11.119979852765884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba631000b7ab4c9%3A0x6c91b5ba42375c3f!2sWARA%20WATHWARE!5e0!3m2!1sen!2sin!4v1773299894065!5m2!1sen!2sin';

const MAP_DIRECTIONS = 'https://maps.app.goo.gl/R3HMnoNFRLGBDZf3A';

const css = `
  @keyframes cFadeLeft {
    from { opacity:0; transform:translateX(-18px); }
    to   { opacity:1; transform:translateX(0); }
  }
  @keyframes cFadeRight {
    from { opacity:0; transform:translateX(18px); }
    to   { opacity:1; transform:translateX(0); }
  }
  @keyframes popIn {
    from { opacity:0; transform:scale(.85) translateY(12px); }
    to   { opacity:1; transform:scale(1)   translateY(0); }
  }
  .c-fl { animation: cFadeLeft  .6s ease both; }
  .c-fr { animation: cFadeRight .6s ease both; }
  .c-d1 { animation-delay:.08s; }
  .c-d2 { animation-delay:.16s; }
  .c-d3 { animation-delay:.24s; }
  .c-d4 { animation-delay:.32s; }
  .cp-page *, .cp-page *::before, .cp-page *::after { box-sizing: border-box; }
  .cp-page { min-height: 100vh; display: flex; flex-direction: column; background: #f8fafc; }
  .cp-section { width: 100%; max-width: 1200px; margin: 0 auto; padding: clamp(1.75rem, 5vw, 4.5rem) clamp(1rem, 5vw, 2rem); }
  .cp-grid { display: grid; grid-template-columns: 1fr; gap: clamp(1.5rem, 4vw, 2rem); align-items: start; }
  @media (min-width: 860px) { .cp-grid { grid-template-columns: minmax(0,1fr) minmax(0,1fr); align-items: stretch; gap: clamp(1.5rem, 3vw, 3rem); } }
  .cp-left { display: flex; flex-direction: column; gap: clamp(1rem, 3vw, 1.5rem); min-width: 0; }
  .cp-heading { font-family: 'Playfair Display', serif; font-size: clamp(1.45rem, 4vw, 2.1rem); font-weight: 700; color: #0f172a; margin: 0 0 0.45rem; line-height: 1.2; word-break: break-word; }
  .cp-accent-bar { width: 44px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, #3068AB, #f0a500); margin-bottom: 0.85rem; flex-shrink: 0; }
  .cp-subtext { font-size: clamp(0.8rem, 2vw, 0.92rem); color: #64748b; line-height: 1.75; margin: 0; word-break: break-word; }
  .cp-cards { display: flex; flex-direction: column; gap: 0.6rem; }
  .cp-card { display: flex; align-items: flex-start; gap: clamp(0.65rem, 2vw, 0.9rem); padding: clamp(0.65rem, 2.5vw, 0.9rem) clamp(0.75rem, 2.5vw, 1rem); background: #fff; border: 1px solid #e8f0fb; border-radius: 12px; box-shadow: 0 1px 5px rgba(48,104,171,0.05); transition: box-shadow .25s, transform .25s, border-color .25s; min-width: 0; overflow: hidden; }
  .cp-card:hover { box-shadow: 0 5px 18px rgba(48,104,171,0.10); border-color: rgba(48,104,171,0.2); transform: translateX(3px); }
  .cp-card-icon { width: clamp(32px,8vw,38px); height: clamp(32px,8vw,38px); border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background: linear-gradient(135deg, #3068AB, #1e4d8c); }
  .cp-card-text { min-width: 0; flex: 1; }
  .cp-card-label { font-size: 0.58rem; font-weight: 800; color: #3068AB; text-transform: uppercase; letter-spacing: 0.13em; margin-bottom: 0.18rem; white-space: nowrap; }
  .cp-card-value { font-size: clamp(0.76rem, 1.8vw, 0.86rem); color: #374151; line-height: 1.45; overflow-wrap: break-word; word-break: break-word; }
  .cp-map-wrap { border-radius: 12px; overflow: hidden; border: 1px solid rgba(48,104,171,0.12); box-shadow: 0 4px 20px rgba(48,104,171,0.09); background: #eef4fb; display: flex; flex-direction: column; width: 100%; height: 200px; }
  @media (min-width: 480px) { .cp-map-wrap { height: 220px; } }
  @media (min-width: 860px) { .cp-map-wrap { height: 240px; } }
  .cp-map-wrap iframe { display: block; width: 100%; height: 100%; flex: 1; border: 0; }
  .cp-map-footer { display: flex; align-items: center; gap: 6px; padding: 8px 13px; background: #f0f6ff; border-top: 1px solid rgba(48,104,171,0.1); flex-shrink: 0; flex-wrap: wrap; }
  .cp-map-footer a { font-size: clamp(0.68rem, 1.8vw, 0.75rem); font-weight: 700; color: #3068AB; text-decoration: none; display: flex; align-items: center; gap: 4px; transition: opacity .2s; word-break: break-word; }
  .cp-map-footer a:hover { opacity:.7; text-decoration: underline; }
  .cp-right { background: #fff; border: 1px solid rgba(48,104,171,0.1); border-radius: 18px; padding: clamp(1.25rem, 5vw, 2.5rem); box-shadow: 0 4px 28px rgba(48,104,171,0.07); display: flex; flex-direction: column; min-width: 0; }
  .cp-form-title { font-size: clamp(0.95rem, 2.5vw, 1.15rem); font-weight: 700; color: #0f172a; margin: 0 0 0.2rem; }
  .cp-form-sub { font-size: clamp(0.68rem, 1.6vw, 0.75rem); color: #94a3b8; margin: 0 0 1.25rem; }
  .cp-field { display: flex; flex-direction: column; gap: 0.3rem; margin-bottom: clamp(0.8rem, 2.5vw, 1rem); }
  .cp-label { font-size: 0.65rem; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.1em; }
  .cp-input { width: 100%; border: 1.5px solid #e2e8f0; border-radius: 10px; background: #f8fafc; padding: clamp(9px, 2.5vw, 11px) clamp(10px, 3vw, 14px); font-size: clamp(0.8rem, 2vw, 0.88rem); color: #1e293b; outline: none; transition: border-color .2s, box-shadow .2s, background .2s; font-family: inherit; }
  .cp-input:focus { border-color: #3068AB; background: #fff; box-shadow: 0 0 0 3px rgba(48,104,171,0.1); }
  .cp-input::placeholder { color: #b0bac8; }
  textarea.cp-input { resize: vertical; min-height: clamp(90px, 20vw, 120px); }
  .cp-phone-row { display: flex; border: 1.5px solid #e2e8f0; border-radius: 10px; overflow: hidden; background: #f8fafc; transition: border-color .2s, box-shadow .2s, background .2s; }
  .cp-phone-row:focus-within { border-color: #3068AB; background: #fff; box-shadow: 0 0 0 3px rgba(48,104,171,0.1); }
  .cp-phone-prefix { display: flex; align-items: center; gap: 5px; padding: 0 clamp(8px, 2.5vw, 12px); font-size: clamp(0.72rem, 1.8vw, 0.8rem); font-weight: 700; color: #3068AB; background: rgba(48,104,171,0.07); border-right: 1.5px solid #e2e8f0; white-space: nowrap; user-select: none; flex-shrink: 0; }
  .cp-phone-input { flex: 1; border: none; background: transparent; padding: clamp(9px,2.5vw,11px) clamp(10px,3vw,14px); font-size: clamp(0.8rem, 2vw, 0.88rem); color: #1e293b; outline: none; font-family: inherit; min-width: 0; }
  .cp-phone-input::placeholder { color: #b0bac8; }
  .cp-error { font-size: 0.68rem; color: #ef4444; margin-top: 2px; }
  .cp-submit { width: 100%; display: flex; align-items: center; justify-content: center; gap: 7px; padding: clamp(0.7rem, 2.5vw, 0.875rem) 1.5rem; border: none; border-radius: 10px; background: linear-gradient(135deg, #3068AB, #1e4d8c); color: #fff; font-family: inherit; font-size: clamp(0.8rem, 2vw, 0.88rem); font-weight: 700; letter-spacing: 0.04em; cursor: pointer; margin-top: 0.4rem; transition: opacity .2s, transform .2s, box-shadow .2s; }
  .cp-submit:hover:not(:disabled) { opacity: .9; transform: translateY(-2px); box-shadow: 0 10px 26px rgba(48,104,171,0.28); }
  .cp-submit:active:not(:disabled) { transform: translateY(0); }
  .cp-submit:disabled { opacity: .6; cursor: not-allowed; }
  .cp-form-note { font-size: clamp(0.62rem, 1.5vw, 0.68rem); color: #94a3b8; text-align: center; margin-top: 0.65rem; }
  @media (max-width: 380px) { .cp-section { padding: 1.25rem 0.85rem; } .cp-card-icon { width: 30px; height: 30px; border-radius: 7px; } .cp-right { padding: 1.1rem; border-radius: 14px; } .cp-map-wrap { height: 180px; } }
  @keyframes sectionFadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
  .section-fade-1 { animation: sectionFadeIn 0.7s ease-out 0.1s both; }
  .section-fade-2 { animation: sectionFadeIn 0.7s ease-out 0.3s both; }

  /* ── Success Popup ── */
  .cp-popup-backdrop {
    position: fixed; inset: 0; z-index: 9999;
    background: rgba(0,0,0,0.45);
    display: flex; align-items: center; justify-content: center;
    padding: 1rem;
    animation: backdropIn .2s ease both;
  }
  @keyframes backdropIn { from { opacity:0; } to { opacity:1; } }
  .cp-popup {
    background: #fff;
    border-radius: 20px;
    padding: clamp(1.75rem, 6vw, 2.75rem) clamp(1.25rem, 5vw, 2.25rem);
    max-width: 400px; width: 100%;
    text-align: center;
    box-shadow: 0 24px 64px rgba(0,0,0,0.18);
    animation: popIn .35s cubic-bezier(.34,1.56,.64,1) both;
  }
  .cp-popup-icon {
    width: 68px; height: 68px; border-radius: 50%;
    background: #EAF3DE;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.35rem;
  }
  .cp-popup-title {
    font-size: clamp(1.1rem, 3vw, 1.3rem);
    font-weight: 700; color: #0f172a;
    margin: 0 0 0.55rem;
  }
  .cp-popup-body {
    font-size: clamp(0.8rem, 2vw, 0.9rem);
    color: #64748b; line-height: 1.65;
    margin: 0 0 1.75rem;
  }
  .cp-popup-btn {
    width: 100%; padding: 0.82rem 1.5rem;
    border: none; border-radius: 10px;
    background: linear-gradient(135deg, #3068AB, #1e4d8c);
    color: #fff; font-family: inherit;
    font-size: clamp(0.82rem, 2vw, 0.9rem);
    font-weight: 700; letter-spacing: 0.03em;
    cursor: pointer;
    transition: opacity .2s, transform .2s, box-shadow .2s;
  }
  .cp-popup-btn:hover { opacity:.9; transform: translateY(-2px); box-shadow: 0 10px 26px rgba(48,104,171,0.28); }
  .cp-popup-btn:active { transform: translateY(0); }
`;

function SuccessPopup({ onClose }: { onClose: () => void }) {
  return (
    <div className="cp-popup-backdrop" onClick={onClose}>
      <div className="cp-popup" onClick={(e) => e.stopPropagation()}>
        <div className="cp-popup-icon">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="#3B6D11"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="cp-popup-title">Message Sent!</p>
        <p className="cp-popup-body">
          We've received your enquiry. Our team will review it and respond shortly.
        </p>
        <button className="cp-popup-btn" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}

export default function ContactPageClient() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { name: '', email: '', mobile: '', message: '' },
  });

  async function onSubmit(values: ContactValues) {
    setStatus('idle');
    setErrorMsg(null);
    try {
      const res = await submitContact(values);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Server error (${res.status})`);
      }
      setStatus('success');
      reset();
    } catch (e: unknown) {
      setStatus('error');
      setErrorMsg(e instanceof Error ? e.message : 'Network error');
    }
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {status === 'success' && <SuccessPopup onClose={() => setStatus('idle')} />}

      <div className="cp-page animate-fadeIn">
        <Header />
        <main style={{ flex: 1 }}>
          <div className="cp-section section-fade-1">
            <div className="cp-grid">

              {/* ══ LEFT ══ */}
              <div className="cp-left c-fl">
                <div>
                  <h2 className="cp-heading">Get In Touch</h2>
                  <div className="cp-accent-bar" />
                  <p className="cp-subtext">
                    Have questions about our products or services? We would love to hear from you.
                    Fill out the form and our team will get back to you as soon as possible.
                  </p>
                </div>

                <div className="cp-cards">
                  {CONTACT_INFO.map(({ Icon, label, value }, i) => (
                    <div key={label} className={`cp-card c-fl c-d${i + 1}`}>
                      <div className="cp-card-icon">
                        <Icon size={17} color="#fff" strokeWidth={1.8} />
                      </div>
                      <div className="cp-card-text">
                        <p className="cp-card-label">{label}</p>
                        <p className="cp-card-value">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cp-map-wrap">
                  <iframe
                    src={MAP_EMBED_SRC}
                    title="WARA WATHWARE Location"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="cp-map-footer">
                    <MapPin size={13} color="#3068AB" />
                    <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer">
                      Get Directions on Google Maps
                      <svg width="10" height="10" viewBox="0 0 11 11" fill="none">
                        <path d="M1 10L10 1M10 1H4M10 1V7" stroke="#3068AB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* ══ RIGHT — form ══ */}
              <div className="cp-right c-fr c-d2">
                <p className="cp-form-title">Send Us a Message</p>
                <p className="cp-form-sub">We've received your enquiry. Our team will review it and respond shortly.</p>

                {status === 'error' && (
                  <div style={{ marginBottom: '1.25rem' }}>
                    <Alert type="error" message={errorMsg || 'Failed to submit. Please try again.'} />
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column' }}>
                  <div className="cp-field">
                    <label htmlFor="c-name" className="cp-label">Full Name</label>
                    <input id="c-name" className="cp-input" placeholder="Enter Your full name" {...register('name')} />
                    {errors.name && <span className="cp-error">{errors.name.message}</span>}
                  </div>

                  <div className="cp-field">
                    <label htmlFor="c-email" className="cp-label">Email Address</label>
                    <input id="c-email" type="email" className="cp-input" placeholder="Enter your.email@example.com" {...register('email')} />
                    {errors.email && <span className="cp-error">{errors.email.message}</span>}
                  </div>

                  <div className="cp-field">
                    <label htmlFor="c-mobile" className="cp-label">Mobile Number</label>
                    <div className="cp-phone-row">
                      <span className="cp-phone-prefix">🇮🇳 +91</span>
                      <input 
                        id="c-mobile" 
                        type="tel" 
                        inputMode="numeric" 
                        className="cp-phone-input" 
                        placeholder="Enter your mobile number" 
                        maxLength={10}
                        {...register('mobile')} 
                        onInput={(e) => {
                          e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                        }}
                      />
                    </div>
                    {errors.mobile && <span className="cp-error">{errors.mobile.message}</span>}
                  </div>

                  <div className="cp-field">
                    <label htmlFor="c-message" className="cp-label">Message</label>
                    <textarea id="c-message" className="cp-input" placeholder="Tell us about your enquiry…" rows={5} {...register('message')} />
                    {errors.message && <span className="cp-error">{errors.message.message}</span>}
                  </div>

                  <button type="submit" disabled={isSubmitting} className="cp-submit">
                    {isSubmitting ? 'Submitting…' : <><Send size={15} strokeWidth={2} /> Send Message</>}
                  </button>

                  <p className="cp-form-note">
                    We respond as soon as possible. Please do not include sensitive credentials.
                  </p>
                </form>
              </div>

            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
