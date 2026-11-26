'use client';

const posts = [
  {
    slug: 'what-is-seo',
    title: 'What Is SEO and Why Your Business Needs It',
    summary: 'SEO means showing your website on Google when people search for what you sell. Here is how it works, in simple words — and why it brings customers every day.',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    imgAlt: 'Laptop showing website analytics and growth charts',
    date: '26 November 2026',
    readTime: '4 min read',
  },
  {
    slug: 'local-seo-more-calls',
    title: 'Local SEO: How to Get More Calls from Google',
    summary: 'When someone near you searches "SEO expert near me" or "plumber near me", Google shows local businesses first. Here is how local SEO puts your business on that list.',
    img: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80',
    imgAlt: 'Map with location pins showing local businesses',
    date: '26 November 2026',
    readTime: '4 min read',
  },
  {
    slug: 'wordpress-seo-steps',
    title: 'WordPress SEO: 5 Simple Steps to Rank Higher',
    summary: 'WordPress makes SEO easy — if you set it up right. These 5 simple steps help your WordPress website rank higher on Google and bring more visitors.',
    img: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80',
    imgAlt: 'Computer screen showing website code',
    date: '26 November 2026',
    readTime: '5 min read',
  },
];

export default function Blog() {
  return (
    <section id="blog">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <span className="section-tag">Blog</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>SEO &amp; WordPress Blog</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, marginTop: '1rem', maxWidth: 640 }}>
            Simple, practical guides about SEO, Local SEO and WordPress — written from real client work.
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
          {posts.map((p) => (
            <a
              key={p.slug}
              href={`/blog/${p.slug}`}
              style={{
                display: 'block',
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                overflow: 'hidden',
                transition: 'all 0.3s',
                textDecoration: 'none',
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
              {/* Image */}
              <div style={{ position: 'relative', paddingBottom: '57%', overflow: 'hidden' }}>
                <img
                  src={p.img}
                  alt={p.imgAlt}
                  loading="lazy"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '1.25rem 1.5rem 1.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600 }}>
                  {p.date} · {p.readTime}
                </span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, marginTop: '0.5rem', lineHeight: 1.4, color: 'var(--text)' }}>
                  {p.title}
                </h4>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7, marginTop: '0.6rem' }}>
                  {p.summary}
                </p>
                <span style={{ display: 'inline-block', marginTop: '1rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)' }}>
                  Read more →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
