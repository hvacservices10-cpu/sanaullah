'use client';

const steps = [
  {
    number: '1.',
    title: 'Discover',
    description:
      'The goal is to understand your business, audience, and project requirements to set clear objectives.',
    tags: ['Client Consultation', 'Competitor Analysis', 'SEO Audit', 'Market Research', 'Goal Setting'],
    highlighted: 'Competitor Analysis',
  },
  {
    number: '2.',
    title: 'Design',
    description:
      'Ideas are transformed into user-friendly, modern, and responsive layouts tailored to your brand.',
    tags: ['Wireframes', 'UI/UX Design', 'Branding', 'Prototyping', 'Visual Design'],
    highlighted: null,
  },
  {
    number: '3.',
    title: 'Deliver',
    description:
      'This phase involves building, testing, and launching your website while ensuring SEO optimization and long-term support.',
    tags: ['Website Development', 'SEO Setup', 'Testing & QA', 'Launch', 'Ongoing Support'],
    highlighted: 'Testing & QA',
  },
];

export default function Process() {
  return (
    <section
      id="process"
      style={{
        background: 'linear-gradient(180deg, rgba(216,254,0,0.02) 0%, transparent 100%)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tag">My Process</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>
            How I Work
          </h2>
          <p style={{ color: 'var(--muted)', marginTop: '1rem', maxWidth: 480, margin: '1rem auto 0' }}>
            A structured, transparent approach to turning your vision into a high-performing digital product.
          </p>
        </div>

        {/* Steps */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            position: 'relative',
          }}
        >
          {steps.map((step, i) => (
            <div
              key={step.title}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 22,
                padding: '2.5rem 2rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(216,254,0,0.35)';
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 25px 60px rgba(0,0,0,0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Ripple decoration */}
              <div
                style={{
                  position: 'absolute',
                  top: -20,
                  right: -20,
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  border: '1px solid rgba(216,254,0,0.08)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: -45,
                  right: -45,
                  width: 170,
                  height: 170,
                  borderRadius: '50%',
                  border: '1px solid rgba(216,254,0,0.04)',
                  pointerEvents: 'none',
                }}
              />

              {/* Step number */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  border: '1px solid var(--border)',
                  background: 'rgba(216,254,0,0.08)',
                  fontWeight: 900,
                  fontSize: '1rem',
                  color: 'var(--accent)',
                  marginBottom: '1.5rem',
                }}
              >
                {step.number}
              </div>

              <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '0.8rem' }}>
                {step.title}
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {step.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {step.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '0.75rem',
                      padding: '0.3rem 0.7rem',
                      borderRadius: 999,
                      background: tag === step.highlighted ? 'rgba(216,254,0,0.12)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${tag === step.highlighted ? 'rgba(216,254,0,0.3)' : 'var(--border)'}`,
                      color: tag === step.highlighted ? 'var(--accent)' : 'var(--muted)',
                      fontWeight: tag === step.highlighted ? 700 : 400,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom connector line for non-last items */}
              {i < steps.length - 1 && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: 16,
                    right: -1,
                    width: 1,
                    height: 40,
                    background: 'linear-gradient(180deg, var(--accent), transparent)',
                    display: 'none',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
