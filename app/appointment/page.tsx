'use client';

import LightBeamButton from '@/components/LightBeamButton';

export default function AppointmentPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        padding: '6rem 1.5rem 4rem',
        background: 'linear-gradient(180deg, rgba(216,254,0,0.05) 0%, transparent 100%)',
        color: 'var(--text)',
      }}
    >
      <div className="container" style={{ maxWidth: 900 }}>
        <a
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--muted)',
            marginBottom: '1.5rem',
            textDecoration: 'none',
          }}
        >
          ← Back to Home
        </a>

        <div
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 24,
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
          }}
        >
          <span className="section-tag">Book an Appointment</span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 900,
              lineHeight: 1.1,
              margin: '1rem 0 1rem',
              letterSpacing: '-0.02em',
            }}
          >
            Let’s talk about your next website, SEO, or growth plan.
          </h1>

          <p
            style={{
              color: 'var(--muted)',
              fontSize: '1rem',
              lineHeight: 1.8,
              maxWidth: 720,
              marginBottom: '2rem',
            }}
          >
            Choose a time that works for you and I’ll help you turn your ideas into a clear, high-impact plan.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <LightBeamButton
              href="https://calendly.com/hello-sanaullah/30min"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Schedule a Call
            </LightBeamButton>
            <a
              href="mailto:sunnymalikk5@gmail.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.1rem 1.5rem',
                background: 'transparent',
                border: '1px solid var(--border)',
                borderRadius: 999,
                color: 'var(--text)',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Email Instead
            </a>
          </div>

          <div
            style={{
              display: 'grid',
              gap: '0.85rem',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            }}
          >
            {[
              '30-minute discovery call',
              'Project planning and strategy',
              'WordPress, SEO, and growth support',
            ].map((item) => (
              <div
                key={item}
                style={{
                  padding: '1rem 1.1rem',
                  borderRadius: 16,
                  border: '1px solid rgba(216,254,0,0.16)',
                  background: 'rgba(216,254,0,0.04)',
                  color: 'var(--muted)',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
