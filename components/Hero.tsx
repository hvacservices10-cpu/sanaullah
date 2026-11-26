'use client';
import { useEffect, useRef, useState } from 'react';
import ParallaxStars from './ParallaxStars';
import LightBeamButton from './LightBeamButton';

const stats = [
  { value: 5, suffix: '+', label: 'Years of Experience', decimals: 0 },
  { value: 6, suffix: '', label: 'SEO Projects', decimals: 0 },
  { value: 16.5, suffix: 'K+', label: 'Clicks in 6 Months', decimals: 1 },
  { value: 5.0, suffix: '/5', label: 'Client Rating (2 reviews)', decimals: 1 },
];

function useCountUp(target: number, duration = 2000, start = false, decimals = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(progress * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return decimals > 0 ? count.toFixed(decimals) : Math.floor(count);
}

function StatCard({ value, suffix, label, decimals }: { value: number; suffix: string; label: string; decimals: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 1800, visible, decimals);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        padding: '1.5rem',
        textAlign: 'center',
        transition: 'border-color 0.3s, transform 0.3s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(216,254,0,0.3)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, color: 'var(--accent)', lineHeight: 1 }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.4rem', fontWeight: 500 }}>{label}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 100,
        paddingBottom: 60,
      }}
    >
      {/* Background Parallax Stars */}
      <ParallaxStars speed={1.2} />

      {/* Glow orbs */}
      <div style={{ position: 'absolute', top: '15%', left: '5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(216,254,0,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(110,231,183,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          
          {/* Left side: Image */}
          <div style={{ flex: '1', minWidth: 280, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div 
              style={{ 
                position: 'relative', 
                width: '100%', 
                maxWidth: 360, 
                aspectRatio: '1/1', 
                borderRadius: '30%', 
                background: 'var(--card)', 
                border: '1px solid var(--border)',
                padding: '1rem',
                transform: 'rotate(-3deg)',
                transition: 'transform 0.4s ease-out',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'rotate(-3deg) scale(1)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
            >
              <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', borderRadius: 'inherit' }}>
                <img 
                  src="/profile.jpg" 
                  alt="Muhammad SanaUllah" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { 
                    e.currentTarget.style.display = 'none'; 
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      parent.style.background = 'linear-gradient(45deg, var(--card2), rgba(216,254,0,0.1))';
                      parent.innerHTML += '<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--muted); font-size: 0.9rem; text-align: center; padding: 2rem;">Please save your image as <br/><strong style="color:var(--accent)">public/profile.jpg</strong></div>';
                    }
                  }}
                />
              </div>
              
              {/* Decorative elements */}
              <div style={{ position: 'absolute', top: -15, left: -15, width: 40, height: 40, borderRadius: '50%', background: 'var(--accent)', zIndex: -1, opacity: 0.8, filter: 'blur(10px)' }} />
              <div style={{ position: 'absolute', bottom: -20, right: 10, width: 60, height: 60, borderRadius: '50%', background: '#6ee7b7', zIndex: -1, opacity: 0.6, filter: 'blur(15px)' }} />
            </div>
          </div>

          {/* Right side: Text Content */}
          <div style={{ flex: '1.2', minWidth: 280 }}>
            {/* Badge */}
            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
              <span className="section-tag">Available for Work</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                <span style={{ color: '#4ade80', marginRight: 6 }}>●</span>
                Open to freelance & consulting
              </span>
            </div>

            {/* Main Heading */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                marginBottom: '1rem',
              }}
            >
              MUHAMMAD
              <br />
              <span style={{ color: 'var(--accent)' }}>SANAULLAH</span>
              <span style={{ color: 'var(--accent)', fontSize: '0.12em' }}>.</span>
            </h1>

            {/* Role */}
            <p
              style={{
                fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
                color: 'var(--muted)',
                fontWeight: 500,
                marginBottom: '1rem',
                letterSpacing: '0.02em',
              }}
            >
              SEO Expert &amp; WordPress Developer
            </p>

            {/* Description */}
            <p
              style={{
                maxWidth: 520,
                color: 'var(--muted)',
                lineHeight: 1.6,
                fontSize: '0.95rem',
                marginBottom: '1.5rem',
              }}
            >
              I help businesses get found on Google with SEO, WordPress &amp; Local SEO —
              more visibility, more calls, more customers.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <LightBeamButton href="#portfolio">
                View Results →
              </LightBeamButton>
              <LightBeamButton
                href="/appointment"
                gradientColors={['#6ee7b7', '#d8fe00', '#6ee7b7']}
              >
                Book Free Consultation
              </LightBeamButton>
            </div>

            {/* Social proof */}
            <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              {[
                { platform: 'LinkedIn', badge: '5.0/5 (2 reviews)', color: '#0a66c2' },
                { platform: 'Experts Makers', badge: 'CEO since 2022', color: '#d8fe00' },
              ].map((p) => (
                <div key={p.platform} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
                  <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                    {p.platform} • <span style={{ color: p.color, fontWeight: 700 }}>{p.badge}</span>
                  </span>
                </div>
              ))}
              <a href="https://www.fiverr.com/s/DB86WNV" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', color: 'var(--muted)', textDecoration: 'none' }}>
                Fiverr • <span style={{ color: '#1dbf73', fontWeight: 700 }}>View profile →</span>
              </a>
              <a href="https://www.upwork.com/freelancers/~01a8ce11673df96a83" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', color: 'var(--muted)', textDecoration: 'none' }}>
                Upwork • <span style={{ color: '#6fda44', fontWeight: 700 }}>View profile →</span>
              </a>
            </div>

            {/* Direct contact line */}
            <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
              <a href="https://wa.me/923035759620" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text)', fontWeight: 700, textDecoration: 'none' }}>📱 WhatsApp: +92 303 5759620</a>
              {' · '}
              <a href="mailto:imdadpg@gmail.com" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>✉️ imdadpg@gmail.com</a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem',
            marginTop: '2rem',
          }}
        >
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
