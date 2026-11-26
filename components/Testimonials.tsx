'use client';
import { useState } from 'react';

// Only verified reviews: the two 5-star LinkedIn reviews (verbatim) and
// one client review that names Muhammad Sanaullah. All other template
// testimonials were unverifiable and have been removed.
const testimonials = [
  {
    name: 'Muhammad Farhan',
    location: 'WordPress Design · LinkedIn, June 2026',
    initials: 'MF',
    color: '#6ee7b7',
    text: 'Great experience working with Sanaullah. He delivered my WordPress website on time, listened to my feedback, and made all the changes I requested without any hassle. I\'m happy with the final website and would work with him again.',
    stars: 5,
  },
  {
    name: 'Muhammad Ali Talib',
    location: 'SEO · LinkedIn, March 2026',
    initials: 'AT',
    color: '#60a5fa',
    text: 'Your communication was clear, friendly, and professional — you kept me updated at every step and delivered exactly what you promised. You explained the SEO audit, on-page improvements, and overall strategy in a way that was easy to understand, which gave me full clarity throughout the process. Your time commitment was also great, and the quality of work was top-notch. I would definitely recommend you to anyone looking for a reliable, hardworking, and results-focused SEO expert.',
    stars: 5,
  },
  {
    name: 'lindsayseamans',
    location: 'United States',
    initials: 'LS',
    color: '#f472b6',
    text: 'Muhammad SanaUllah delivered outstanding website maintenance services, exceeding expectations in every aspect. His proactive communication and quick response times made working together an absolute breeze. Highly recommended!',
    stars: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const visibleCount = 3;
  const total = testimonials.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const visible = Array.from({ length: visibleCount }, (_, i) => testimonials[(current + i) % total]);

  return (
    <section
      id="testimonials"
      style={{
        background: 'rgba(12,15,20,0.6)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-tag">Testimonials</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>What Clients Say</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginTop: '1rem' }}>
            Rated 5.0 out of 5 (2 reviews) on LinkedIn
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          {visible.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: '1.75rem',
                position: 'relative',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(216,254,0,0.2)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              {/* Quote mark */}
              <div style={{ fontSize: '3rem', color: 'var(--accent)', lineHeight: 1, marginBottom: '1rem', opacity: 0.4, fontFamily: 'Georgia, serif' }}>"</div>

              {/* Stars */}
              <div style={{ display: 'flex', gap: 2, marginBottom: '1rem' }}>
                {Array.from({ length: t.stars }).map((_, si) => (
                  <span key={si} style={{ color: '#ffd166', fontSize: '0.9rem' }}>★</span>
                ))}
              </div>

              {/* Text */}
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem', fontStyle: 'italic' }}>
                {t.text}
              </p>

              {/* Client */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    background: `${t.color}20`,
                    border: `1px solid ${t.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    color: t.color,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={prev}
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1px solid var(--border)',
              background: 'var(--card)',
              color: 'var(--text)',
              cursor: 'pointer',
              fontSize: '1.1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)'; }}
            aria-label="Previous"
          >
            ←
          </button>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? 24 : 8,
                  height: 8,
                  borderRadius: 999,
                  background: i === current ? 'var(--accent)' : 'var(--border)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1px solid var(--border)',
              background: 'var(--card)',
              color: 'var(--text)',
              cursor: 'pointer',
              fontSize: '1.1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)'; }}
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
