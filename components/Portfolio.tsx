'use client';

// Real client results from Google Search Console. No project images are
// stored in this repo — the screenshots are published on LinkedIn
// (linkedin.com/in/muhammadsanaullah02) as proof.
const results = [
  {
    clicks: '16.5K+',
    impressions: '1.61M impressions',
    period: '6 months',
    text: 'Client website growth — clicks doubled from 7.87K in 6 months of SEO work.',
  },
  {
    clicks: '12.5K',
    impressions: '453K impressions',
    period: '3 months',
    text: 'Client website — Google Search Console results.',
  },
  {
    clicks: '3.85K',
    impressions: '141K impressions',
    period: '28 days',
    text: 'Client website — Google Search Console results.',
  },
  {
    clicks: '1.21K',
    impressions: '74K impressions',
    period: '3 months',
    text: 'Client website — growth from almost zero in 3 months of SEO work.',
  },
  {
    clicks: '992',
    impressions: '62.9K impressions',
    period: '28 days',
    text: 'Client website — Google Search Console results.',
  },
  {
    clicks: '938',
    impressions: '36.6K impressions',
    period: '7 days',
    text: 'Client website — one week of Google Search Console results.',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <span className="section-tag">Results</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>Real Results, Real Growth</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, marginTop: '1rem', maxWidth: 640 }}>
            These are real client results from Google Search Console. The screenshots
            are published on my LinkedIn profile.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {results.map((r) => (
            <div
              key={r.clicks + r.period}
              style={{
                display: 'block',
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                overflow: 'hidden',
                transition: 'all 0.3s',
                padding: '1.75rem',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(216,254,0,0.3)';
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 24px 60px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--accent)',
                  background: 'rgba(216,254,0,0.08)',
                  padding: '0.3rem 0.8rem',
                  borderRadius: 999,
                  border: '1px solid rgba(216,254,0,0.2)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {r.period}
              </span>
              <div style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 900, color: 'var(--accent)', lineHeight: 1.1, marginTop: '1rem' }}>
                {r.clicks}
              </div>
              <div style={{ fontSize: '0.95rem', color: 'var(--text)', fontWeight: 700, marginTop: '0.25rem' }}>
                clicks · {r.impressions}
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7, marginTop: '0.75rem' }}>
                {r.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
