'use client';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Mr Usama',
    location: 'Pakistan',
    initials: 'MU',
    color: '#6ee7b7',
    text: 'Had a great experience on my website designing!! Sajjid & his team understood exactly what I wanted, very professional, responsive and kept me posted throughout the process. Thank you Sajjid. Highly Recommend!!',
    stars: 5,
  },
  {
    name: "Green and Lovely's",
    location: 'United States',
    initials: 'GL',
    color: '#a78bfa',
    text: 'Perfect and was exactly what I needed and very fast - accurate also!',
    stars: 5,
  },
  {
    name: 'jiujitsusavage',
    location: 'United States',
    initials: 'JJ',
    color: '#fb923c',
    text: 'Got everything working! could not be happier',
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
  {
    name: 'Jboutlines',
    location: 'Germany',
    initials: 'JB',
    color: '#60a5fa',
    text: 'Very prompt delivery, final result was creative and to my satisfaction.',
    stars: 5,
  },
  {
    name: 'larsbrahh',
    location: 'Belgium',
    initials: 'LB',
    color: '#34d399',
    text: 'Great communication, fast delivery, and solid work. Understood the request perfectly and delivered exactly what I needed. Would definitely work with again.',
    stars: 5,
  },
  {
    name: 'Rgamboa9',
    location: 'United States',
    initials: 'RG',
    color: '#fbbf24',
    text: 'Absolutely nailed it. The resume was clean, modern, and aligned perfectly with my goals. The designer was responsive, understood my direction clearly, and delivered a product I\'m proud to use. Highly recommend!',
    stars: 5,
  },
  {
    name: 'shadi19',
    location: 'United Kingdom',
    initials: 'SH',
    color: '#e879f9',
    text: 'Excellent and amazing developer, so helpful, so friendly amazing work. He is a great great exceptional developer very much recommended.',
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
