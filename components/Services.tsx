'use client';

// Services exactly as listed on LinkedIn:
// SEO, Web Development, Web Design, Digital Marketing, Content Strategy, Blogging.
const services = [
  {
    icon: '🔍',
    title: 'SEO',
    description: 'On-page, off-page, local and technical SEO that moves your website up on Google and brings more clicks, calls and customers.',
    tags: ['On-Page SEO', 'Off-Page SEO', 'Local SEO', 'Keyword Research', 'Link Building'],
    highlighted: 'Local SEO',
  },
  {
    icon: '✏️',
    title: 'Web Development',
    description: 'Fast, responsive WordPress websites built clean and ready for SEO from day one.',
    tags: ['WordPress', 'Yoast SEO', 'Rank Math', 'HTML'],
    highlighted: 'WordPress',
  },
  {
    icon: '✦',
    title: 'Web Design',
    description: 'Modern, clean website designs that look good and turn visitors into customers.',
    tags: ['WordPress Design', 'Responsive Design'],
    highlighted: null,
  },
  {
    icon: '🚀',
    title: 'Digital Marketing',
    description: 'Google Ads and social media campaigns that bring real leads, not just clicks.',
    tags: ['Google Ads', 'Facebook Ads', 'Instagram Ads'],
    highlighted: 'Google Ads',
  },
  {
    icon: '📝',
    title: 'Content Strategy',
    description: 'Content plans built on keyword research that help your website rank and your brand grow.',
    tags: ['Content Writing', 'Article Writing', 'Keyword Research'],
    highlighted: null,
  },
  {
    icon: '📖',
    title: 'Blogging',
    description: 'SEO-friendly blog posts and articles that bring steady organic traffic.',
    tags: ['Article Writing', 'Content Writing', 'SEO Content'],
    highlighted: null,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        position: 'relative',
        background: 'rgba(255,255,255,0.01)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <span className="section-tag">What I Do</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, maxWidth: 500 }}>
            SEO, WordPress &amp; Digital Marketing Services
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, marginTop: '1rem' }}>
            Starting at $10/hr · Rated 5.0/5 (2 reviews) · Remote or in person (Multan)
          </p>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {services.map((svc, i) => (
            <div
              key={svc.title}
              style={{
                background: 'var(--card)',
                border: `1px solid ${i === 0 ? 'rgba(216,254,0,0.25)' : 'var(--border)'}`,
                borderRadius: 20,
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(216,254,0,0.35)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = i === 0 ? 'rgba(216,254,0,0.25)' : 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Top accent */}
              {i === 0 && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--accent)' }} />
              )}

              {/* Icon */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: i === 0 ? 'rgba(216,254,0,0.1)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${i === 0 ? 'rgba(216,254,0,0.2)' : 'var(--border)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.3rem',
                  marginBottom: '1.2rem',
                }}
              >
                {svc.icon}
              </div>

              {/* Number */}
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 700, marginBottom: '0.5rem', letterSpacing: '0.06em' }}>
                0{i + 1}
              </div>

              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.8rem' }}>{svc.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {svc.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {svc.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '0.75rem',
                      padding: '0.3rem 0.7rem',
                      borderRadius: 999,
                      background: tag === svc.highlighted ? 'rgba(216,254,0,0.12)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${tag === svc.highlighted ? 'rgba(216,254,0,0.3)' : 'var(--border)'}`,
                      color: tag === svc.highlighted ? 'var(--accent)' : 'var(--muted)',
                      fontWeight: tag === svc.highlighted ? 700 : 400,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
